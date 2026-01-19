import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User, UserRole } from '../entities/user.entity';
import { Tenant } from '../entities/tenant.entity';
import { LoginDto, RegisterDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
        @InjectRepository(Tenant)
        private tenantRepository: Repository<Tenant>,
        private jwtService: JwtService,
    ) { }

    async register(registerDto: RegisterDto): Promise<{ accessToken: string }> {
        const { email, password, tenantName, role } = registerDto;

        // Check if user exists
        const existingUser = await this.userRepository.findOne({ where: { email } });
        if (existingUser) {
            throw new ConflictException('User already exists');
        }

        // Create Tenant
        const tenant = this.tenantRepository.create({ name: tenantName });
        await this.tenantRepository.save(tenant);

        // Hash Password
        const passwordHash = await bcrypt.hash(password, 10);

        // Create User
        const user = this.userRepository.create({
            email,
            passwordHash,
            role: role || UserRole.ADMIN, // Default to admin for new tenant
            tenant,
        });
        await this.userRepository.save(user);

        return this.generateToken(user);
    }

    async login(loginDto: LoginDto): Promise<{ accessToken: string }> {
        const { email, password } = loginDto;
        const user = await this.userRepository.findOne({
            where: { email },
            relations: ['tenant']
        });

        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (!isMatch) {
            throw new UnauthorizedException('Invalid credentials');
        }

        return this.generateToken(user);
    }

    async validateUser(payload: any): Promise<User | null> {
        const { sub: id } = payload;
        return this.userRepository.findOne({ where: { id }, relations: ['tenant'] });
    }

    async validateGoogleUser(details: { googleId: string; email: string; name: string }): Promise<User> {
        let user = await this.userRepository.findOne({ where: { googleId: details.googleId } });
        if (user) return user;

        user = await this.userRepository.findOne({ where: { email: details.email } });
        if (user) {
            user.googleId = details.googleId;
            return this.userRepository.save(user);
        }

        // Associate new user with a new personal tenant
        const tenant = this.tenantRepository.create({ name: `Personal Tenant - ${details.name}` });
        await this.tenantRepository.save(tenant);

        user = this.userRepository.create({
            email: details.email,
            googleId: details.googleId,
            role: UserRole.CLIENT, // Default role for Google login
            tenant,
            passwordHash: '', // No password
        });
        // Explicitly set tenantId because Subscriber might not trigger or we want explicit link
        user.tenant = tenant;

        return this.userRepository.save(user);
    }

    private generateToken(user: User): { accessToken: string } {
        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role,
            tenantId: user.tenantId
        };
        return {
            accessToken: this.jwtService.sign(payload),
        };
    }
}

