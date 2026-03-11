import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { PGVectorStore } from '@langchain/community/vectorstores/pgvector';
import { VertexAIEmbeddings } from '@langchain/google-vertexai';
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';
import { Document } from '@langchain/core/documents';
import { LawDocument } from '../entities/law-document.entity';
import { UAE_LAW_SEED, LawSeedEntry } from './seeds/uae-law.seed';

export interface SourceCitation {
    title: string;
    source: string;
    category: string;
    article?: string;
    excerpt: string;
}

@Injectable()
export class KnowledgeService implements OnModuleInit {
    private readonly logger = new Logger(KnowledgeService.name);
    private vectorStore: PGVectorStore | null = null;

    constructor(
        @InjectRepository(LawDocument)
        private lawDocumentRepo: Repository<LawDocument>,
        private dataSource: DataSource,
    ) {}

    async onModuleInit() {
        const credentials = process.env.GOOGLE_APPLICATION_CREDENTIALS;
        if (!credentials) {
            this.logger.warn(
                'GOOGLE_APPLICATION_CREDENTIALS not set — KnowledgeService (RAG / embeddings) is disabled. ' +
                'Chat will fall back to bare LLM mode.',
            );
            return;
        }
        await this.initVectorStore();
    }

    private async initVectorStore(): Promise<void> {
        try {
            // Enable pgvector extension (requires superuser)
            await this.dataSource.query('CREATE EXTENSION IF NOT EXISTS vector;');

            const embeddings = new VertexAIEmbeddings({ model: 'text-embedding-004' });

            this.vectorStore = await PGVectorStore.initialize(embeddings, {
                postgresConnectionOptions: {
                    host: process.env.POSTGRES_HOST || 'localhost',
                    port: parseInt(process.env.POSTGRES_PORT || '5432', 10),
                    user: process.env.POSTGRES_USER || 'postgres',
                    password: process.env.POSTGRES_PASSWORD || 'postgres',
                    database: process.env.POSTGRES_DB || 'uae_law_assistant',
                },
                tableName: 'law_embeddings',
                columns: {
                    idColumnName: 'id',
                    vectorColumnName: 'embedding',
                    contentColumnName: 'content',
                    metadataColumnName: 'metadata',
                },
            } as any);

            this.logger.log('PGVectorStore initialised — RAG is active');
        } catch (err: any) {
            this.logger.error(`Failed to initialise vector store: ${err?.message}`, err?.stack);
        }
    }

    // ── Public API ─────────────────────────────────────────────────────────────

    isAvailable(): boolean {
        return this.vectorStore !== null;
    }

    async similaritySearch(query: string, k = 5): Promise<Array<{ content: string; metadata: Record<string, any> }>> {
        if (!this.vectorStore) return [];
        // Sanitize and truncate the query before embedding
        const safeQuery = query.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim().slice(0, 500);
        if (!safeQuery) return [];
        try {
            const results = await this.vectorStore.similaritySearch(safeQuery, k);
            return results.map((r) => ({ content: r.pageContent, metadata: r.metadata }));
        } catch (err: any) {
            this.logger.warn(`similaritySearch failed: ${err?.message}`);
            return [];
        }
    }

    async listDocuments(): Promise<LawDocument[]> {
        return this.lawDocumentRepo.find({ order: { createdAt: 'DESC' } });
    }

    async deleteDocument(id: string): Promise<{ deleted: boolean }> {
        const doc = await this.lawDocumentRepo.findOne({ where: { id } });
        if (!doc) return { deleted: false };

        if (this.vectorStore && doc.vectorIds?.length) {
            try {
                await this.vectorStore.delete({ ids: doc.vectorIds });
            } catch (err: any) {
                this.logger.warn(`Could not delete vectors for doc ${id}: ${err?.message}`);
            }
        }
        await this.lawDocumentRepo.remove(doc);
        return { deleted: true };
    }

    // ── Ingestion helpers ──────────────────────────────────────────────────────

    async ingestText(
        text: string,
        meta: { title: string; source: string; category?: string; article?: string },
    ): Promise<LawDocument> {
        if (!this.vectorStore) throw new Error('Vector store is not available — set GOOGLE_APPLICATION_CREDENTIALS');

        const splitter = new RecursiveCharacterTextSplitter({ chunkSize: 1000, chunkOverlap: 200 });
        const chunks = await splitter.splitText(text);

        const ids = chunks.map(() => crypto.randomUUID());

        const docs: Document[] = chunks.map((chunk, i) => ({
            pageContent: chunk,
            metadata: {
                title: meta.title,
                source: meta.source,
                category: meta.category ?? '',
                article: meta.article ?? '',
                chunkIndex: i,
            },
        }));

        await this.vectorStore.addDocuments(docs, { ids } as any);

        const record = this.lawDocumentRepo.create({
            title: meta.title,
            source: meta.source,
            category: meta.category ?? '',
            chunkCount: chunks.length,
            vectorIds: ids,
            fileSizeBytes: Buffer.byteLength(text, 'utf8'),
        });
        return this.lawDocumentRepo.save(record);
    }

    async ingestPdf(fileBuffer: Buffer, meta: { title: string; source: string; category?: string }): Promise<LawDocument> {
        // Lazy-load pdf-parse to avoid issues if not installed
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        const pdfParse = require('pdf-parse') as (buf: Buffer) => Promise<{ text: string }>;
        const { text } = await pdfParse(fileBuffer);
        return this.ingestText(text, { ...meta, fileSizeBytes: fileBuffer.byteLength } as any);
    }

    // ── Seed default UAE law data ──────────────────────────────────────────────

    async seedDefaultData(): Promise<{ seeded: number; skipped: number }> {
        if (!this.vectorStore) throw new Error('Vector store is not available — set GOOGLE_APPLICATION_CREDENTIALS');

        let seeded = 0;
        let skipped = 0;

        for (const entry of UAE_LAW_SEED) {
            const existing = await this.lawDocumentRepo.findOne({
                where: { title: entry.title, source: entry.source },
            });
            if (existing) {
                skipped++;
                continue;
            }
            await this.ingestText(entry.content, {
                title: entry.title,
                source: entry.source,
                category: entry.category,
                article: entry.article,
            });
            seeded++;
        }

        this.logger.log(`Seed complete: ${seeded} new entries, ${skipped} already existed.`);
        return { seeded, skipped };
    }
}
