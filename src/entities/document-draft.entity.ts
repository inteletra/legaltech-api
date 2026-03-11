import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export enum DocumentType {
    NDA = 'nda',
    EMPLOYMENT_CONTRACT = 'employment_contract',
    SERVICE_AGREEMENT = 'service_agreement',
    LEASE_AGREEMENT = 'lease_agreement',
    MOU = 'mou',
    SHAREHOLDER_AGREEMENT = 'shareholder_agreement',
    TERMINATION_LETTER = 'termination_letter',
    DEMAND_LETTER = 'demand_letter',
    CUSTOM = 'custom',
}

export enum DocumentStatus {
    DRAFT = 'draft',
    REVIEWED = 'reviewed',
    FINALIZED = 'finalized',
}

export interface ReviewIssue {
    type: 'risk' | 'missing_clause' | 'ambiguity' | 'non_compliant' | 'suggestion';
    severity: 'high' | 'medium' | 'low';
    section?: string;
    description: string;
    recommendation: string;
}

export interface ReviewResult {
    overallRisk: 'high' | 'medium' | 'low';
    complianceScore: number;      // 0–100
    issues: ReviewIssue[];
    summary: string;
    missingClauses: string[];
    reviewedAt: string;
}

@Entity('document_drafts')
export class DocumentDraft {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ name: 'user_id', type: 'uuid' })
    userId: string;

    @Column({ name: 'tenant_id', type: 'uuid', nullable: true })
    tenantId: string;

    @Column()
    title: string;

    @Column({ type: 'enum', enum: DocumentType, default: DocumentType.CUSTOM })
    type: DocumentType;

    @Column({ type: 'enum', enum: DocumentStatus, default: DocumentStatus.DRAFT })
    status: DocumentStatus;

    /** AI-generated or user-provided content (Markdown) */
    @Column({ type: 'text' })
    content: string;

    /** Parameters the user provided to generate the document */
    @Column({ type: 'jsonb', nullable: true })
    parameters: Record<string, any>;

    /** Structured review result from AI review pass */
    @Column({ type: 'jsonb', nullable: true })
    reviewResult: ReviewResult | null;

    /** Version counter — incremented on every save */
    @Column({ default: 1 })
    version: number;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;
}
