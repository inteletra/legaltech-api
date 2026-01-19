import { Controller, Post, Body, Get, UseGuards, Request } from '@nestjs/common';
import { ChatService } from './chat.service';
import { SendMessageDto } from './dto/chat.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';

@Controller('chat')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ChatController {
    constructor(private readonly chatService: ChatService) { }

    @Post()
    async sendMessage(@Request() req: any, @Body() dto: SendMessageDto) {
        return this.chatService.sendMessage(req.user.id, dto.message, dto.metadata);
    }

    @Get('history')
    async getHistory(@Request() req: any) {
        return this.chatService.getHistory(req.user.id);
    }
}

