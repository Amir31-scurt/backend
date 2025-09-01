import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { MeasurementsModule } from './measurements/measurements.module';
import { ModelsModule } from './models/models.module';
import { SeedModule } from './seed/seed.module';
import { OrdersModule } from './orders/orders.module';

@Module({
  imports: [UsersModule, PrismaModule, AuthModule, MeasurementsModule, ModelsModule, SeedModule, OrdersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
