import { Column } from 'typeorm';

export abstract class TenantBaseEntity {
    @Column({ name: 'tenant_id', type: 'uuid', nullable: true })
    tenantId: string;
}
