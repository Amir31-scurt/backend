import { Controller, ParseIntPipe, Param, Get } from '@nestjs/common';
import { ModelsService } from './models.service';

@Controller('models')
export class ModelsController {
    constructor(private modelsService: ModelsService) {}
    @Get()
    findAll() {
    return this.modelsService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
    return this.modelsService.findOne(id);
    }
}
