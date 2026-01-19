import { IsString, IsEmail, MinLength, IsEnum, IsOptional } from 'class-validator';
import { UserRole } from '../../entities/user.entity';

export class RegisterDto {
    @IsEmail()
    email: string;

    @IsString()
    @MinLength(6)
    password: string;

    @IsString()
    tenantName: string; // Creates a new Tenant

    @IsEnum(UserRole)
    @IsOptional()
    role?: UserRole; // Defaults to ADMIN for new tenant creator
}

export class LoginDto {
    @IsEmail()
    email: string;

    @IsString()
    password: string;
}
