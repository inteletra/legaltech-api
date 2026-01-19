import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { DocumentsService } from './documents.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('documents')
@UseGuards(JwtAuthGuard)
export class DocumentsController {
    constructor(private readonly documentsService: DocumentsService) { }

    @Post('ingest')
    async ingest(@Body() body: { content: string; metadata?: any }) {
        return this.documentsService.ingestText(body.content, body.metadata);
    }
}
