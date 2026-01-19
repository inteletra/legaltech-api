
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { Tenant } from './entities/tenant.entity';
import { User } from './entities/user.entity';
import { AuthModule } from './auth/auth.module';
import { TenantInterceptor } from './auth/tenant.interceptor';
import { TenantSubscriber } from './auth/tenant.subscriber';

import { ClsModule } from 'nestjs-cls';
import { ChatModule } from './chat/chat.module';
import { VectorStoreModule } from './vector-store/vector-store.module';
import { DocumentsModule } from './documents/documents.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ClsModule.forRoot({
      global: true,
      middleware: { mount: true },
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.POSTGRES_HOST || 'localhost',
      port: parseInt(process.env.POSTGRES_PORT || '5432', 10),
      username: process.env.POSTGRES_USER || 'postgres',
      password: process.env.POSTGRES_PASSWORD || 'postgres',
      database: process.env.POSTGRES_DB || 'uae_law_assistant',
      entities: [Tenant, User],
      synchronize: true, // Auto-create tables (Dev only)
    }),
    AuthModule,
    ChatModule,
    VectorStoreModule,
    DocumentsModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_INTERCEPTOR,
      useClass: TenantInterceptor,
    },
    TenantSubscriber,
  ],
})
export class AppModule { }
