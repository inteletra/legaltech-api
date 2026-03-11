import { IsEmail, IsEnum } from 'class-validator';
import { UserRole } from '../../entities/user.entity';
import { ApiProperty } from '@nestjs/swagger';

export class InviteMemberDto {
  @ApiProperty({ example: 'lawyer@firm.ae' })
  @IsEmail()
  email: string;

  @ApiProperty({ enum: UserRole, example: UserRole.LAWYER })
  @IsEnum(UserRole)
  role: UserRole;
}
