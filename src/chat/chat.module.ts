import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChatService } from './chat.service';
import { ChatController } from './chat.controller';
import { ChatLog } from '../entities/chat-log.entity';
import { ChatSession } from '../entities/chat-session.entity';
import { KnowledgeModule } from '../knowledge/knowledge.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([ChatLog, ChatSession]),
    KnowledgeModule,
  ],
  providers: [ChatService],
  controllers: [ChatController],
})
export class ChatModule {}

