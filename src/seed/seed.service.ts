import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class SeedService {
  constructor(private prisma: PrismaService) {}

  async seedAdmin() {
    const existingAdmin = await this.prisma.user.findUnique({
      where: { email: 'admin@example.com' },
    });

    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash('passer123', 10);
      await this.prisma.user.create({
        data: {
          email: 'admin@example.com',
          name: 'Admin',
          password: hashedPassword,
          role: 'ADMIN' as any,
          accessToken: '',
          refreshToken: '',
        },
      });
      console.log('Admin user created successfully');
    } else {
      console.log('Admin user already exists');
    }
  }

  async seedModels() {
    const models = [
      {
        name: 'Classic Boubou',
        imageUrl: 'https://example.com/boubou1.jpg',
        description: 'Traditional African boubou',
        category: 'boubou',
        price: 150.0,
      },
      {
        name: 'Modern Suit',
        imageUrl: 'https://example.com/suit1.jpg',
        description: 'Contemporary business suit',
        category: 'suit',
        price: 300.0,
      },
    ];

    for (const model of models) {
      const existing = await this.prisma.model.findFirst({
        where: { name: model.name },
      });

      if (!existing) {
        await this.prisma.model.create({ data: model });
        console.log(`Model ${model.name} created successfully`);
      } else {
        console.log(`Model ${model.name} already exists`);
      }
    }
  }

  async runAllSeeds() {
    console.log('Starting database seeding...');
    await this.seedAdmin();
    await this.seedModels();
    console.log('Database seeding completed!');
  }
} 