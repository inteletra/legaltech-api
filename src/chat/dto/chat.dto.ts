import { IsString, IsNotEmpty, IsOptional, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class SendMessageDto {
    @ApiProperty({ example: 'What are UAE overtime calculation rules?' })
    @IsString()
    @IsNotEmpty()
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
