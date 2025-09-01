import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CreateMeasurementDto } from './dto/create-measurement.dto';

import { MeasurementsService } from './measurements.service';

@Controller('measurements')
export class MeasurementsController {
  constructor(private readonly measurementsService: MeasurementsService) {}
  // measurements.controller.ts
  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Req() req, @Body() dto: CreateMeasurementDto) {
    return this.measurementsService.create(req.user.id, dto);
  }

  @Get()
  get(@Req() req) {
    return this.measurementsService.findByUser(req.user.id);
  }
}
