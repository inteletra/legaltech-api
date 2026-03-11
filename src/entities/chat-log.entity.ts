import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { TenantBaseEntity } from './tenant-base.entity';
import { User } from './user.entity';
import { ChatSession } from './chat-session.entity';

export enum ChatRole {
    USER = 'user',
    SYSTEM = 'system',
    ASSISTANT = 'assistant',
}

@Entity('chat_logs')
export class ChatLog extends TenantBaseEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'text' })
    message: string;

    @Column({ type: 'enum', enum: ChatRole })
    role: ChatRole;

    @Column({ type: 'jsonb', nullable: true })
    metadata: any;

    @Column({ name: 'user_id', type: 'uuid' })
    userId: string;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'user_id' })
    user: User;

    @Column({ name: 'session_id', type: 'uuid', nullable: true })
    sessionId: string | null;

    @ManyToOne(() => ChatSession, (session) => session.messages, { nullable: true })
    @JoinColumn({ name: 'session_id' })
    session: ChatSession;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;
}
