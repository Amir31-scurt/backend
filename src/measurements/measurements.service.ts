import { Injectable } from '@nestjs/common';
import { CreateMeasurementDto } from './dto/create-measurement.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MeasurementsService {
  constructor(private prisma: PrismaService) {}

  // measurements.service.ts
  create(userId: number, dto: CreateMeasurementDto) {
    return this.prisma.measurement.create({
      data: {
        ...dto,
        user: { connect: { id: userId } },
      },
    });
  }

  findByUser(userId: number) {
    return this.prisma.measurement.findFirst({
      where: { userId },
    });
  }
}
