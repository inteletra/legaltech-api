import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChatService } from './chat.service';
import { ChatController } from './chat.controller';
import { ChatLog } from '../entities/chat-log.entity';
import { VectorStoreModule } from '../vector-store/vector-store.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([ChatLog]),
    VectorStoreModule,
  ],
  providers: [ChatService],
  controllers: [ChatController],
})
export class ChatModule { }
