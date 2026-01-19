import { EntitySubscriberInterface, EventSubscriber, InsertEvent } from 'typeorm';
import { ClsService } from 'nestjs-cls';
import { Injectable } from '@nestjs/common';
import { TenantBaseEntity } from '../entities/tenant-base.entity';

@Injectable()
@EventSubscriber()
export class TenantSubscriber implements EntitySubscriberInterface<TenantBaseEntity> {
    constructor(private readonly cls: ClsService) { }

    listenTo() {
        // This subscriber will listen to any entity that extends TenantBaseEntity 
        // BUT TypeORM listeners on abstract classes are tricky. 
        // Often better to check instanceof in beforeInsert or use concrete classes.
        // However, explicitly returning the abstract class often works if inheritance is set up right.
        // If not, we might need a different strategy. Let's try inheritance check.
        return Object;
    }

    beforeInsert(event: InsertEvent<any>) {
        // Check if entity has tenantId property and it's missing
        if ('tenantId' in event.entity && !event.entity.tenantId) {
            const tenantId = this.cls.get('TENANT_ID');
            if (tenantId) {
                event.entity.tenantId = tenantId;
            }
        }
    }
}
