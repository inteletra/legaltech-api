import {
    Controller,
    Post,
    Get,
    Delete,
    Param,
    Body,
    UploadedFile,
    UseInterceptors,
    UseGuards,
    HttpCode,
    HttpStatus,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';
import { KnowledgeService } from './knowledge.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../entities/user.entity';

class IngestTextDto {
    @IsString() title: string;
    @IsString() source: string;
    @IsOptional() @IsString() category?: string;
    @IsOptional() @IsString() article?: string;
    @IsString() content: string;
}

class UploadDocumentDto {
    @IsString() title: string;
    @IsString() source: string;
    @IsOptional() @IsString() category?: string;
}

@ApiTags('Knowledge')
@ApiBearerAuth()
@Controller('knowledge')
@UseGuards(JwtAuthGuard, RolesGuard)
export class KnowledgeController {
    constructor(private readonly knowledgeService: KnowledgeService) {}

    /** List all ingested law documents */
    @ApiOperation({ summary: 'List all law documents in the knowledge base' })
    @Get('documents')
    listDocuments() {
        return this.knowledgeService.listDocuments();
    }

    /** Seed default UAE law articles (idempotent — skips already-seeded entries) */
    @ApiOperation({ summary: 'Seed the knowledge base with default UAE law articles' })
    @Roles(UserRole.ADMIN)
    @Post('seed')
    @HttpCode(HttpStatus.OK)
    seed() {
        return this.knowledgeService.seedDefaultData();
    }

    /** Ingest raw text */
    @ApiOperation({ summary: 'Ingest a raw text article into the knowledge base (Admin only)' })
    @Roles(UserRole.ADMIN)
    @Post('ingest-text')
    ingestText(@Body() dto: IngestTextDto) {
        return this.knowledgeService.ingestText(dto.content, {
            title: dto.title,
            source: dto.source,
            category: dto.category,
            article: dto.article,
        });
    }

    /** Upload a PDF */
    @ApiOperation({ summary: 'Upload a PDF document and ingest into the knowledge base (Admin only)' })
    @ApiConsumes('multipart/form-data')
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                file: { type: 'string', format: 'binary' },
                title: { type: 'string' },
                source: { type: 'string' },
                category: { type: 'string' },
            },
        },
    })
    @Roles(UserRole.ADMIN)
    @Post('upload')
    @UseInterceptors(FileInterceptor('file', { limits: { fileSize: 20 * 1024 * 1024 } }))
    uploadPdf(
        @UploadedFile() file: Express.Multer.File,
        @Body() body: UploadDocumentDto,
    ) {
        return this.knowledgeService.ingestPdf(file.buffer, {
            title: body.title,
            source: body.source,
            category: body.category,
        });
    }

    /** Delete a document by ID */
    @ApiOperation({ summary: 'Delete a law document and its embeddings (Admin only)' })
    @Roles(UserRole.ADMIN)
    @Delete('documents/:id')
    @HttpCode(HttpStatus.OK)
    deleteDocument(@Param('id') id: string) {
        return this.knowledgeService.deleteDocument(id);
    }

    /** Health/status check */
    @ApiOperation({ summary: 'Check whether RAG/vector-store is available' })
    @Get('status')
    status() {
        return {
            ragEnabled: this.knowledgeService.isAvailable(),
            message: this.knowledgeService.isAvailable()
                ? 'Vector store is operational — agentic RAG is active.'
                : 'Vector store is offline — GOOGLE_APPLICATION_CREDENTIALS not configured.',
        };
    }
}
