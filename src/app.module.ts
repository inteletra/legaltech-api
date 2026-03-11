
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { Tenant } from './entities/tenant.entity';
import { User } from './entities/user.entity';
import { ChatLog } from './entities/chat-log.entity';
import { ChatSession } from './entities/chat-session.entity';
import { TenantUsage } from './entities/tenant-usage.entity';
import { LawDocument } from './entities/law-document.entity';
import { DocumentDraft } from './entities/document-draft.entity';
import { AuthModule } from './auth/auth.module';
import { TenantInterceptor } from './auth/tenant.interceptor';
import { TenantSubscriber } from './auth/tenant.subscriber';
import { ClsModule } from 'nestjs-cls';
import { ChatModule } from './chat/chat.module';
import { KnowledgeModule } from './knowledge/knowledge.module';
import { SubscriptionModule } from './subscription/subscription.module';
import { TenantModule } from './tenant/tenant.module';
import { DocumentModule } from './document/document.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ClsModule.forRoot({ global: true, middleware: { mount: true } }),
    // Rate limiting: 100 requests per 60 seconds per IP
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 100 }]),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.POSTGRES_HOST || 'localhost',
      port: parseInt(process.env.POSTGRES_PORT || '5432', 10),
      username: process.env.POSTGRES_USER || 'postgres',
      password: process.env.POSTGRES_PASSWORD || 'postgres',
      database: process.env.POSTGRES_DB || 'uae_law_assistant',
      entities: [Tenant, User, ChatLog, ChatSession, TenantUsage, LawDocument, DocumentDraft],
      synchronize: true,
    }),
    AuthModule,
    ChatModule,
    KnowledgeModule,
    SubscriptionModule,
    TenantModule,
    DocumentModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    { provide: APP_INTERCEPTOR, useClass: TenantInterceptor },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    TenantSubscriber,
  ],
})
export class AppModule {}

