import { Injectable } from '@nestjs/common';
import { CreateModelDto } from './dto/create-model.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ModelsService {
    constructor(private prisma: PrismaService) {}
    create(dto: CreateModelDto) {
        return this.prisma.model.create({ data: dto });
    }

    findAll() { 
        return this.prisma.model.findMany();
    }

    findOne(id: number) {
        return this.prisma.model.findUnique({ where: { id } });
    }
}
