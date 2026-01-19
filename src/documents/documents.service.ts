import { Injectable, Logger } from '@nestjs/common';
import { VectorStoreService } from '../vector-store/vector-store.service';
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';
import { Document } from '@langchain/core/documents';

@Injectable()
export class DocumentsService {
    private readonly logger = new Logger(DocumentsService.name);

    constructor(private vectorStoreService: VectorStoreService) { }

    async ingestText(content: string, metadata: any = {}) {
        this.logger.log('Ingesting text document...');
        const splitter = new RecursiveCharacterTextSplitter({
            chunkSize: 1000,
            chunkOverlap: 200,
        });

        const docs = await splitter.createDocuments([content], [metadata]);
        await this.vectorStoreService.addDocuments(docs);
        this.logger.log(`Ingested ${docs.length} chunks.`);
        return { success: true, chunks: docs.length };
    }
}
