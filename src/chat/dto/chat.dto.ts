import { IsString, IsNotEmpty, IsOptional, IsUUID, MaxLength } from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class SendMessageDto {
    @ApiProperty({ example: 'What are UAE overtime calculation rules?' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(8000, { message: 'Message must not exceed 8000 characters' })
    @Transform(({ value }) => (typeof value === 'string' ? value.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim() : value))
    message: string;

    @ApiPropertyOptional({ description: 'Existing session ID to continue a conversation' })
    @IsUUID()
    @IsOptional()
    sessionId?: string;

    @IsOptional()
    metadata?: any;
}

export class CreateSessionDto {
    @ApiPropertyOptional({ example: 'Golden Visa Questions' })
    @IsString()
    @IsOptional()
    title?: string;
}
