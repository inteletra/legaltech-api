import { Controller, Get, Post, Delete, Patch, Body, Param, Request, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiParam } from '@nestjs/swagger';
import { TenantService } from './tenant.service';
import { InviteMemberDto } from './dto/invite-member.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../entities/user.entity';
import { IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

class UpdateRoleDto {
  @ApiProperty({ enum: UserRole })
  @IsEnum(UserRole)
  role: UserRole;
}

@ApiTags('Team Management')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('tenant')
export class TenantController {
  constructor(private readonly tenantService: TenantService) {}

  @ApiOperation({ summary: 'List all members of this tenant' })
  @Get('members')
  getMembers(@Request() req: any) {
    return this.tenantService.getMembers(req.user.tenantId);
  }

  @ApiOperation({ summary: 'Invite a new member (Admin only)' })
  @Roles(UserRole.ADMIN)
  @Post('members/invite')
  inviteMember(@Request() req: any, @Body() dto: InviteMemberDto) {
    return this.tenantService.inviteMember(req.user.tenantId, dto);
  }

  @ApiOperation({ summary: 'Update a member role (Admin only)' })
  @ApiParam({ name: 'userId', type: String })
  @Roles(UserRole.ADMIN)
  @Patch('members/:userId/role')
  updateRole(@Request() req: any, @Param('userId') userId: string, @Body() dto: UpdateRoleDto) {
    return this.tenantService.updateMemberRole(req.user.tenantId, userId, dto.role);
  }

  @ApiOperation({ summary: 'Remove a member (Admin only)' })
  @ApiParam({ name: 'userId', type: String })
  @Roles(UserRole.ADMIN)
  @Delete('members/:userId')
  removeMember(@Request() req: any, @Param('userId') userId: string) {
    return this.tenantService.removeMember(req.user.tenantId, req.user.id, userId);
  }
}
