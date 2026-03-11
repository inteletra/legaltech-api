import { Injectable, ConflictException, ForbiddenException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User, UserRole } from '../entities/user.entity';
import { Tenant } from '../entities/tenant.entity';
import { TenantUsage } from '../entities/tenant-usage.entity';
import { PlanTier } from '../entities/subscription-plan.entity';
import { InviteMemberDto } from './dto/invite-member.dto';

const PLAN_MEMBER_LIMITS: Record<PlanTier, number> = {
  [PlanTier.FREE]: 3,
  [PlanTier.PRO]: 20,
  [PlanTier.ENTERPRISE]: -1,
};

@Injectable()
export class TenantService {
  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
    @InjectRepository(Tenant) private tenantRepository: Repository<Tenant>,
  ) {}

  async getMembers(tenantId: string): Promise<Omit<User, 'passwordHash'>[]> {
    const users = await this.userRepository.find({ where: { tenantId } });
    return users.map(({ passwordHash, ...rest }) => rest as any);
  }

  async inviteMember(tenantId: string, dto: InviteMemberDto): Promise<{ message: string; tempPassword: string }> {
    const tenant = await this.tenantRepository.findOne({ where: { id: tenantId } });
    if (!tenant) throw new NotFoundException('Tenant not found');

    const memberCount = await this.userRepository.count({ where: { tenantId } });
    const limit = PLAN_MEMBER_LIMITS[tenant.plan];
    if (limit !== -1 && memberCount >= limit) {
      throw new ForbiddenException(
        `Team member limit of ${limit} reached. Upgrade your plan to add more members.`,
      );
    }

    const existing = await this.userRepository.findOne({ where: { email: dto.email } });
    if (existing) throw new ConflictException('A user with this email already exists');

    // Generate a temporary password – in production, send via email
    const tempPassword = Math.random().toString(36).slice(-10) + 'A1!';
    const passwordHash = await bcrypt.hash(tempPassword, 10);

    const newUser = this.userRepository.create({
      email: dto.email,
      passwordHash,
      role: dto.role,
      tenantId,
    });
    await this.userRepository.save(newUser);

    // In production: send invitation email with tempPassword via SES/SendGrid
    return {
      message: `Invitation created for ${dto.email}. Share the temporary password securely.`,
      tempPassword,
    };
  }

  async removeMember(tenantId: string, requestingUserId: string, targetUserId: string): Promise<void> {
    if (requestingUserId === targetUserId) {
      throw new ForbiddenException('You cannot remove yourself');
    }
    const user = await this.userRepository.findOne({ where: { id: targetUserId, tenantId } });
    if (!user) throw new NotFoundException('Member not found in this tenant');
    await this.userRepository.remove(user);
  }

  async updateMemberRole(tenantId: string, targetUserId: string, role: UserRole): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id: targetUserId, tenantId } });
    if (!user) throw new NotFoundException('Member not found in this tenant');
    user.role = role;
    return this.userRepository.save(user);
  }
}
