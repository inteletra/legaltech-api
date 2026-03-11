import {
    IsEnum,
    IsString,
    IsOptional,
    MaxLength,
    IsObject,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { DocumentType, DocumentStatus } from '../../entities/document-draft.entity';

const stripControl = (v: unknown): unknown =>
    typeof v === 'string' ? v.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g, '').trim() : v;

export class GenerateDocumentDto {
    @IsEnum(DocumentType)
    type: DocumentType;

    @IsString()
    @MaxLength(200)
    @Transform(({ value }) => stripControl(value))
    title: string;

    /** Free-form key/value map of template parameters (party names, dates, etc.) */
    @IsOptional()
    @IsObject()
    parameters?: Record<string, string>;
}

export class ReviewDocumentDto {
    /** If supplied, the service reviews this content instead of the saved draft */
    @IsOptional()
    @IsString()
    @MaxLength(80_000)
    @Transform(({ value }) => stripControl(value))
    content?: string;
}

export class UpdateDocumentDto {
    @IsOptional()
    @IsString()
    @MaxLength(200)
    @Transform(({ value }) => stripControl(value))
    title?: string;

    @IsOptional()
    @IsString()
    @MaxLength(80_000)
    @Transform(({ value }) => stripControl(value))
    content?: string;

    @IsOptional()
    @IsEnum(DocumentStatus)
    status?: DocumentStatus;
}
