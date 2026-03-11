import { Controller, Get, Patch, Body, Request, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { SubscriptionService } from './subscription.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { UserRole } from '../entities/user.entity';
import { PlanTier } from '../entities/subscription-plan.entity';
import { IsEnum } from 'class-validator';

class UpgradePlanDto {
  @IsEnum(PlanTier)
  tier: PlanTier;
}

@ApiTags('Subscription')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('subscription')
export class SubscriptionController {
  constructor(private readonly subscriptionService: SubscriptionService) {}

  @ApiOperation({ summary: 'Get current usage and plan for this tenant' })
  @Get('usage')
  getUsage(@Request() req: any) {
    return this.subscriptionService.getUsageSummary(req.user.tenantId);
  }

  @ApiOperation({ summary: 'List all available plans' })
  @Get('plans')
  getPlans() {
    return this.subscriptionService.getPlanDetails();
  }

  @ApiOperation({ summary: 'Upgrade / change plan (Admin only)' })
  @Roles(UserRole.ADMIN)
  @Patch('upgrade')
  upgradePlan(@Request() req: any, @Body() dto: UpgradePlanDto) {
    return this.subscriptionService.upgradePlan(req.user.tenantId, dto.tier);
  }
}
