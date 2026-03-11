import {
    Controller,
    Post,
    Get,
    Patch,
    Delete,
    Param,
    Body,
    UseGuards,
    Request,
    ParseUUIDPipe,
    Res,
    HttpCode,
    HttpStatus,
} from '@nestjs/common';
import type { Response } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { DocumentService } from './document.service';
import { GenerateDocumentDto, UpdateDocumentDto } from './dto/document.dto';
import { DocumentStatus } from '../entities/document-draft.entity';

interface AuthRequest extends Request {
    user: { userId: string; tenantId: string };
}

@Controller('document')
@UseGuards(JwtAuthGuard)
export class DocumentController {
    constructor(private readonly documentService: DocumentService) {}

    /** List all documents for the authenticated user */
    @Get()
    list(@Request() req: AuthRequest) {
        return this.documentService.list(req.user.userId);
    }

    /** Get a single document (with content + review result) */
    @Get(':id')
    get(@Request() req: AuthRequest, @Param('id', ParseUUIDPipe) id: string) {
        return this.documentService.get(req.user.userId, id);
    }

    /** Generate a new document using AI */
    @Post('generate')
    generate(@Request() req: AuthRequest, @Body() dto: GenerateDocumentDto) {
        return this.documentService.generate(
            req.user.userId,
            req.user.tenantId,
            dto.type,
            dto.title,
            dto.parameters ?? {},
        );
    }

    /** Run an AI review pass on an existing document */
    @Post(':id/review')
    review(@Request() req: AuthRequest, @Param('id', ParseUUIDPipe) id: string) {
        return this.documentService.review(req.user.userId, id);
    }

    /** Update document content / title / status */
    @Patch(':id')
    async update(
        @Request() req: AuthRequest,
        @Param('id', ParseUUIDPipe) id: string,
        @Body() dto: UpdateDocumentDto,
    ) {
        let doc = await this.documentService.get(req.user.userId, id);

        if (dto.content !== undefined) {
            doc = await this.documentService.save(req.user.userId, id, dto.content);
        }
        if (dto.status !== undefined) {
            doc = await this.documentService.updateStatus(req.user.userId, id, dto.status as DocumentStatus);
        }
        return doc;
    }

    /** Finalize a document */
    @Post(':id/finalize')
    finalize(@Request() req: AuthRequest, @Param('id', ParseUUIDPipe) id: string) {
        return this.documentService.updateStatus(req.user.userId, id, DocumentStatus.FINALIZED);
    }

    /** Export document as plain-text file download */
    @Get(':id/export')
    async export(
        @Request() req: AuthRequest,
        @Param('id', ParseUUIDPipe) id: string,
        @Res() res: Response,
    ) {
        const doc = await this.documentService.get(req.user.userId, id);
        const filename = `${doc.title.replace(/[^a-z0-9_\-]/gi, '_')}.md`;
        res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
        res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
        res.send(doc.content ?? '');
    }

    /** Delete a document */
    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    delete(@Request() req: AuthRequest, @Param('id', ParseUUIDPipe) id: string) {
        return this.documentService.delete(req.user.userId, id);
    }
}
