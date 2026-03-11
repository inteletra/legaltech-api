import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('law_documents')
export class LawDocument {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    title: string;

    /** e.g. "Federal Decree-Law No. 33 of 2021" */
    @Column()
    source: string;

    /** e.g. "Labour Law", "Golden Visa", "Commercial Law" */
    @Column({ nullable: true })
    category: string;

    /** Number of vector chunks stored in pgvector for this document */
    @Column({ type: 'int', default: 0 })
    chunkCount: number;

    /** UUIDs assigned to each chunk in the law_embeddings pgvector table */
    @Column({ type: 'simple-array', nullable: true })
    vectorIds: string[];

    /** Byte-size of the original file (0 for text ingestion) */
    @Column({ type: 'bigint', default: 0 })
    fileSizeBytes: number;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;
}
