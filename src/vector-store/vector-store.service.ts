import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { VertexAIEmbeddings } from '@langchain/google-vertexai';
import { PGVectorStore } from '@langchain/community/vectorstores/pgvector';
import { Document } from '@langchain/core/documents';
import { PoolConfig } from 'pg';

@Injectable()
export class VectorStoreService implements OnModuleInit {
    private vectorStore: PGVectorStore;
    private readonly logger = new Logger(VectorStoreService.name);

    constructor(private configService: ConfigService) { }

    async onModuleInit() {
        this.logger.log('Initializing Vector Store...');
        const embeddings = new VertexAIEmbeddings({
            model: 'text-embedding-004',
        });

        const pgConfig: PoolConfig = {
            host: this.configService.get<string>('POSTGRES_HOST'),
            port: parseInt(this.configService.get<string>('POSTGRES_PORT') || '5432'),
            user: this.configService.get<string>('POSTGRES_USER'),
            password: this.configService.get<string>('POSTGRES_PASSWORD'),
            database: this.configService.get<string>('POSTGRES_DB'),
        };

        try {
            this.vectorStore = await PGVectorStore.initialize(embeddings, {
                postgresConnectionOptions: pgConfig,
                tableName: 'document_embeddings',
                columns: {
                    idColumnName: 'id',
                    vectorColumnName: 'embedding',
                    contentColumnName: 'content',
                    metadataColumnName: 'metadata',
                },
                distanceStrategy: 'cosine',
            });
            this.logger.log('Vector Store initialized successfully');
        } catch (error) {
            this.logger.error('Failed to initialize Vector Store', error);
            throw error;
        }
    }

    async addDocuments(documents: Document[]): Promise<void> {
        await this.vectorStore.addDocuments(documents);
    }

    async similaritySearch(query: string, k = 4): Promise<Document[]> {
        return this.vectorStore.similaritySearch(query, k);
    }
}
