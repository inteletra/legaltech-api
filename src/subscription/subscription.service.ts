import { Injectable, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TenantUsage } from '../entities/tenant-usage.entity';
import { Tenant } from '../entities/tenant.entity';
import { PlanTier } from '../entities/subscription-plan.entity';

const PLAN_LIMITS: Record<PlanTier, { messages: number; members: number; label: string; price: number }> = {
  [PlanTier.FREE]: { messages: 50, members: 3, label: 'Free', price: 0 },
  [PlanTier.PRO]: { messages: 500, members: 20, label: 'Pro', price: 49 },
  [PlanTier.ENTERPRISE]: { messages: -1, members: -1, label: 'Enterprise', price: 199 },
};

@Injectable()
export class SubscriptionService {
  constructor(
    @InjectRepository(TenantUsage)
    private usageRepository: Repository<TenantUsage>,
    @InjectRepository(Tenant)
    private tenantRepository: Repository<Tenant>,
  ) {}

  async checkAndIncrementUsage(tenantId: string): Promise<void> {
    const tenant = await this.tenantRepository.findOne({ where: { id: tenantId } });
    if (!tenant) throw new ForbiddenException('Tenant not found');

    const limit = PLAN_LIMITS[tenant.plan].messages;
    if (limit === -1) return; // unlimited

    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;

    let usage = await this.usageRepository.findOne({ where: { tenantId, year, month } });
    if (!usage) {
      usage = this.usageRepository.create({ tenantId, year, month, messageCount: 0 });
    }

    if (usage.messageCount >= limit) {
      throw new ForbiddenException(
        `Monthly message limit of ${limit} reached for ${PLAN_LIMITS[tenant.plan].label} plan. Please upgrade to continue.`,
      );
    }

    usage.messageCount++;
    await this.usageRepository.save(usage);
  }

  async getUsageSummary(tenantId: string) {
    const tenant = await this.tenantRepository.findOne({ where: { id: tenantId } });
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;

    const usage = await this.usageRepository.findOne({ where: { tenantId, year, month } });
    const plan = tenant?.plan ?? PlanTier.FREE;
    const limits = PLAN_LIMITS[plan];

    return {
      plan,
      planLabel: limits.label,
      priceMonthly: limits.price,
      messagesUsed: usage?.messageCount ?? 0,
      messagesLimit: limits.messages,
      maxTeamMembers: limits.members,
      periodYear: year,
      periodMonth: month,
    };
  }

  async upgradePlan(tenantId: string, tier: PlanTier): Promise<Tenant> {
    const tenant = await this.tenantRepository.findOne({ where: { id: tenantId } });
    if (!tenant) throw new ForbiddenException('Tenant not found');
    tenant.plan = tier;
    // In production, set planExpiresAt after Stripe webhook confirms payment
    return this.tenantRepository.save(tenant);
  }

  getPlanDetails() {
    return Object.entries(PLAN_LIMITS).map(([tier, limits]) => ({
      tier,
      ...limits,
    }));
  }
}
