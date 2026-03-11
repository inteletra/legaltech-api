
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ChatVertexAI } from '@langchain/google-vertexai';
import { HumanMessage, AIMessage, SystemMessage } from '@langchain/core/messages';
import { DynamicStructuredTool } from '@langchain/core/tools';
import { ChatPromptTemplate, MessagesPlaceholder } from '@langchain/core/prompts';
import { createToolCallingAgent, AgentExecutor } from '@langchain/classic/agents';
import { z } from 'zod';
import { ChatLog, ChatRole } from '../entities/chat-log.entity';
import { ChatSession } from '../entities/chat-session.entity';
import { KnowledgeService, SourceCitation } from '../knowledge/knowledge.service';

const SYSTEM_PROMPT = `You are an expert UAE Legal AI Assistant with deep knowledge of UAE laws, regulations, and compliance requirements.

You have access to a curated database of UAE legal documents. Before answering any legal question, ALWAYS use the search_uae_law tool to find relevant provisions. This ensures your answers are grounded in actual UAE law.

Guidelines:
- Search the knowledge base for relevant laws before answering
- Cite specific laws and article numbers in your response
- Structure answers clearly with headings where appropriate
- Provide practical examples when helpful (e.g., gratuity calculations)
- Use formal but accessible language
- Always include a brief disclaimer that your answers are informational and users should consult a qualified UAE lawyer for specific legal advice
- For Arabic names of laws, include them when relevant

If the knowledge base contains no relevant documents on a topic, answer from your training knowledge and note that you are drawing on general knowledge.`;

@Injectable()
export class ChatService {
    private chatModel: ChatVertexAI | null = null;

    constructor(
        @InjectRepository(ChatLog)
        private chatLogRepository: Repository<ChatLog>,
        @InjectRepository(ChatSession)
        private chatSessionRepository: Repository<ChatSession>,
        private knowledgeService: KnowledgeService,
    ) {
        try {
            this.chatModel = new ChatVertexAI({
                temperature: 0.3,
                model: 'gemini-1.5-pro',
                maxOutputTokens: 2048,
            });
        } catch {
            // Vertex AI credentials not configured — chat will return a stub response
            this.chatModel = null;
        }
    }

    // ── Sessions ──────────────────────────────────────────────────────────────

    async createSession(userId: string, title = 'New Consultation'): Promise<ChatSession> {
        const session = this.chatSessionRepository.create({ userId, title });
        return this.chatSessionRepository.save(session);
    }

    async getSessions(userId: string): Promise<ChatSession[]> {
        return this.chatSessionRepository.find({
            where: { userId },
            order: { updatedAt: 'DESC' },
            take: 50,
        });
    }

    async deleteSession(userId: string, sessionId: string): Promise<void> {
        const session = await this.chatSessionRepository.findOne({ where: { id: sessionId, userId } });
        if (!session) throw new NotFoundException('Session not found');
        // Delete messages first
        await this.chatLogRepository.delete({ sessionId });
        await this.chatSessionRepository.remove(session);
    }

    // ── Messages ──────────────────────────────────────────────────────────────

    async sendMessage(userId: string, message: string, sessionId?: string, _metadata?: any): Promise<ChatLog> {
        // Resolve or auto-create session
        let session: ChatSession;
        if (sessionId) {
            const found = await this.chatSessionRepository.findOne({ where: { id: sessionId, userId } });
            if (!found) throw new NotFoundException('Session not found');
            session = found;
        } else {
            session = await this.createSession(userId, message.slice(0, 60));
        }

        // Save user message
        await this.saveLog(userId, session.id, message, ChatRole.USER);

        // Build history context (last 20 exchanges, excluding the just-saved user message)
        const history = await this.getHistory(userId, session.id);
        const contextHistory = history.slice(0, -1).slice(-20);

        // Generate response (agentic RAG → bare LLM → fallback)
        const { answer, sources } = await this.generateAgenticResponse(message, contextHistory);

        // Bump session updatedAt so it sorts to top
        await this.chatSessionRepository.save(session);

        // Persist AI response with citation metadata
        const responseMeta = sources.length > 0 ? { sources } : undefined;
        return this.saveLog(userId, session.id, answer, ChatRole.ASSISTANT, responseMeta);
    }

    async getHistory(userId: string, sessionId?: string): Promise<ChatLog[]> {
        const where: any = { userId };
        if (sessionId) where.sessionId = sessionId;
        return this.chatLogRepository.find({
            where,
            order: { createdAt: 'ASC' },
            take: 50,
        });
    }

    // ── Agentic RAG core ──────────────────────────────────────────────────────

    private async generateAgenticResponse(
        message: string,
        history: ChatLog[],
    ): Promise<{ answer: string; sources: SourceCitation[] }> {
        if (!this.chatModel) {
            return {
                answer:
                    '⚠️ The AI model is not yet configured. Set `GOOGLE_APPLICATION_CREDENTIALS` in your `.env` file to enable Vertex AI (Gemini). Your question has been recorded.',
                sources: [],
            };
        }

        if (this.knowledgeService.isAvailable()) {
            return this.runAgentWithRAG(message, history);
        }

        return this.runBareLLM(message, history);
    }

    private async runAgentWithRAG(
        message: string,
        history: ChatLog[],
    ): Promise<{ answer: string; sources: SourceCitation[] }> {
        const allSources: SourceCitation[] = [];

        const searchTool = new DynamicStructuredTool({
            name: 'search_uae_law',
            description:
                'Search the UAE legal knowledge base for relevant laws, regulations, articles, and provisions. ' +
                'Always use this tool before answering any legal question.',
            schema: z.object({
                query: z.string().describe('The specific legal topic or question to search for'),
            }),
            func: async ({ query }) => {
                const results = await this.knowledgeService.similaritySearch(query, 5);

                if (results.length === 0) {
                    return 'No specific UAE legal documents found for this query. Answer from general legal knowledge and clearly note this.';
                }

                results.forEach((r) => {
                    const exists = allSources.some(
                        (s) => s.title === r.metadata.title && s.article === r.metadata.article,
                    );
                    if (!exists) {
                        allSources.push({
                            title: r.metadata.title as string,
                            source: r.metadata.source as string,
                            category: r.metadata.category as string,
                            article: r.metadata.article as string | undefined,
                            excerpt: (r.content as string).slice(0, 400),
                        });
                    }
                });

                return results
                    .map((r) => {
                        const ref = `${r.metadata.title} (${r.metadata.source}${r.metadata.article ? ' | ' + r.metadata.article : ''})`;
                        return `**${ref}**\n${r.content}`;
                    })
                    .join('\n\n---\n\n');
            },
        });

        const tools = [searchTool];

        const prompt = ChatPromptTemplate.fromMessages([
            ['system', SYSTEM_PROMPT],
            new MessagesPlaceholder('chat_history'),
            ['human', '{input}'],
            new MessagesPlaceholder('agent_scratchpad'),
        ]);

        const agent = createToolCallingAgent({ llm: this.chatModel!, tools, prompt });
        const executor = new AgentExecutor({ agent, tools, maxIterations: 5, verbose: false });

        const chatHistory = history.map((log) =>
            log.role === ChatRole.USER ? new HumanMessage(log.message) : new AIMessage(log.message),
        );

        try {
            const result = await executor.invoke({ input: message, chat_history: chatHistory });
            const answer = typeof result.output === 'string' ? result.output : JSON.stringify(result.output);
            return { answer, sources: allSources };
        } catch (err: any) {
            console.error('[ChatService] Agent error, falling back to bare LLM:', err?.message);
            return this.runBareLLM(message, history);
        }
    }

    private async runBareLLM(
        message: string,
        history: ChatLog[],
    ): Promise<{ answer: string; sources: SourceCitation[] }> {
        try {
            const msgs = [
                new SystemMessage(SYSTEM_PROMPT),
                ...history.map((log) =>
                    log.role === ChatRole.USER ? new HumanMessage(log.message) : new AIMessage(log.message),
                ),
                new HumanMessage(message),
            ];
            const response = await this.chatModel!.invoke(msgs);
            const answer = typeof response.content === 'string' ? response.content : JSON.stringify(response.content);
            return { answer, sources: [] };
        } catch (err: any) {
            return {
                answer: `AI service error: ${err?.message ?? 'Unknown error'}. Please try again.`,
                sources: [],
            };
        }
    }

    private async saveLog(
        userId: string,
        sessionId: string,
        message: string,
        role: ChatRole,
        metadata?: any,
    ): Promise<ChatLog> {
        const log = this.chatLogRepository.create({ userId, sessionId, message, role, metadata });
        return this.chatLogRepository.save(log);
    }
}

