import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DocumentDraft } from '../entities/document-draft.entity';
import { DocumentService } from './document.service';
import { DocumentController } from './document.controller';
import { KnowledgeModule } from '../knowledge/knowledge.module';

@Module({
    imports: [TypeOrmModule.forFeature([DocumentDraft]), KnowledgeModule],
    providers: [DocumentService],
    controllers: [DocumentController],
    exports: [DocumentService],
})
export class DocumentModule {}
