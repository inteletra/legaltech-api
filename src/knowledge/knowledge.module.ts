import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LawDocument } from '../entities/law-document.entity';
import { KnowledgeService } from './knowledge.service';
import { KnowledgeController } from './knowledge.controller';

@Module({
    imports: [TypeOrmModule.forFeature([LawDocument])],
    providers: [KnowledgeService],
    controllers: [KnowledgeController],
    exports: [KnowledgeService],
})
export class KnowledgeModule {}
