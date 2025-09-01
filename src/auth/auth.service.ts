// src/auth/auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { UsersService } from '../users/users.service';
import { Role } from '../users/dto/create-user.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async register(data: RegisterDto) {
    const existingUser = await this.prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) throw new Error('Email already registered');

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = await this.prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        gender: data.gender ?? ('OTHER' as any),
        role: Role.CLIENT as any,
        password: hashedPassword,
        accessToken: '',
        refreshToken: '',
      },
    });

    return this.signToken(user);
  }

  async validateUser(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (user && (await bcrypt.compare(password, user.password))) {
      user.password = '';
      return user;
    }
    return null;
  }

  async login(data: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: data.email },
    });

    if (!user || !(await bcrypt.compare(data.password, user.password))) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.signToken(user);
  }

  async validateGoogleUser(profile: any) {
    const email = profile.emails[0].value;
    let user = await this.prisma.user.findUnique({
      where: { email },
    });
    if (!user) {
      user = await this.usersService.create({
        email,
        name: profile.displayName,
        provider: 'google',
        password: '', // Google users don't have a password
        accessToken: '',
        refreshToken: '',
      });
    }
    return user;
  }

  private signToken(user: any) {
    const payload = { sub: user.id, email: user.email, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}

// Seed admin user
async function seedAdmin(prisma: PrismaService) {
  const hashedPassword = await bcrypt.hash('passer123', 10);
  await prisma.user.create({
    data: {
      email: 'admin@example.com',
      name: 'Admin',
      password: hashedPassword,
      role: 'ADMIN' as any,
      accessToken: '',
      refreshToken: '',
    },
  });
}
