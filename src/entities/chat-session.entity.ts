import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { ChatLog } from './chat-log.entity';
import { TenantBaseEntity } from './tenant-base.entity';

@Entity('chat_sessions')
export class ChatSession extends TenantBaseEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

  @Column({ default: 'New Consultation' })
  title: string;

  @OneToMany(() => ChatLog, (log) => log.session)
  messages: ChatLog[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
