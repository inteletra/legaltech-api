
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ChatVertexAI } from '@langchain/google-vertexai';
import { HumanMessage, SystemMessage, AIMessage } from '@langchain/core/messages';
import { ChatLog, ChatRole } from '../entities/chat-log.entity';
import { User } from '../entities/user.entity';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class ChatService {
    private chatModel: ChatVertexAI;

    constructor(
        @InjectRepository(ChatLog)
        private chatLogRepository: Repository<ChatLog>,
        private configService: ConfigService,
    ) {
        this.chatModel = new ChatVertexAI({
            temperature: 0.7,
            model: 'gemini-pro',
            // Ensure GOOGLE_APPLICATION_CREDENTIALS or similar env var is set for Vertex AI
        });
    }

    async sendMessage(userId: string, message: string, metadata?: any): Promise<ChatLog> {
        // 1. Save User Message
        await this.saveLog(userId, message, ChatRole.USER, metadata);

        // 2. Get Context (History)
        const history = await this.getHistory(userId);
        const messages = [
            new SystemMessage('You are a UAE Legal AI Assistant. You provide accurate legal information based on UAE laws.'),
            ...history.map(log =>
                log.role === ChatRole.USER ? new HumanMessage(log.message) : new AIMessage(log.message)
            ),
            new HumanMessage(message),
        ];

        // 3. Generate Response
        // For now, we assume simple generation. Future: RAG would happen here.
        const response = await this.chatModel.invoke(messages);
        const aiResponse = typeof response.content === 'string' ? response.content : JSON.stringify(response.content);

        // 4. Save AI Response
        return this.saveLog(userId, aiResponse, ChatRole.ASSISTANT, metadata);
    }

    async getHistory(userId: string): Promise<ChatLog[]> {
        return this.chatLogRepository.find({
            where: { userId },
            order: { createdAt: 'ASC' }, // Oldest first for context
            take: 20, // Limit context window
        });
    }

    private async saveLog(userId: string, message: string, role: ChatRole, metadata?: any): Promise<ChatLog> {
        const log = this.chatLogRepository.create({
            userId,
            message,
            role,
            metadata,
        });
        // TenantId is auto-injected by TenantSubscriber
        return this.chatLogRepository.save(log);
    }
}

