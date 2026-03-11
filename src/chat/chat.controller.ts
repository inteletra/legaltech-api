import { Controller, Post, Body, Get, Delete, Param, Query, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiParam, ApiQuery } from '@nestjs/swagger';
import { ChatService } from './chat.service';
import { SendMessageDto, CreateSessionDto } from './dto/chat.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';

@ApiTags('Chat')
@ApiBearerAuth()
@Controller('chat')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ChatController {
    constructor(private readonly chatService: ChatService) { }

    // ── Sessions ────────────────────────────────────────────────────────────

    @ApiOperation({ summary: 'List all chat sessions for this user' })
    @Get('sessions')
    getSessions(@Request() req: any) {
        return this.chatService.getSessions(req.user.id);
    }

    @ApiOperation({ summary: 'Create a new named chat session' })
    @Post('sessions')
    createSession(@Request() req: any, @Body() dto: CreateSessionDto) {
        return this.chatService.createSession(req.user.id, dto.title);
    }

    @ApiOperation({ summary: 'Delete a chat session and all its messages' })
    @ApiParam({ name: 'sessionId', type: String })
    @Delete('sessions/:sessionId')
    deleteSession(@Request() req: any, @Param('sessionId') sessionId: string) {
        return this.chatService.deleteSession(req.user.id, sessionId);
    }

    // ── Messages ────────────────────────────────────────────────────────────

    @ApiOperation({ summary: 'Send a message (creates session automatically if no sessionId provided)' })
    @Post()
    sendMessage(@Request() req: any, @Body() dto: SendMessageDto) {
        return this.chatService.sendMessage(req.user.id, dto.message, dto.sessionId, dto.metadata);
    }

    @ApiOperation({ summary: 'Get message history for a session (or all messages if no sessionId)' })
    @ApiQuery({ name: 'sessionId', required: false })
    @Get('history')
    getHistory(@Request() req: any, @Query('sessionId') sessionId?: string) {
        return this.chatService.getHistory(req.user.id, sessionId);
    }
}

