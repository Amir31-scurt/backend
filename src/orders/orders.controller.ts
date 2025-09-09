import { Body, Controller, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { UpdateOrderDto } from './dto/update-order.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RequestWithUser } from '../common/interfaces/request-with-user.interface';
import { OrdersService } from './orders.service';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { ValidateOrderDto } from './dto/validate-order.dto';
import { SelectModelDto } from './dto/select-model.dto';
import { GenerateAiDto } from './dto/generate-ai.dto';

@Controller('orders')
export class OrdersController {
    constructor(private ordersService: OrdersService) {}

    @Get()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('admin')
    getAllOrders() {
        return this.ordersService.getAll();
    }

    @Patch(':id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('admin')
    updateOrderStatus(
        @Param('id') id: string,
        @Body() updateOrderDto: UpdateOrderDto,
    ) {
        return this.ordersService.updateStatus(+id, updateOrderDto);
    }

    @Get('me')
    @UseGuards(JwtAuthGuard)
    async getMyOrders(@Req() req: RequestWithUser) {
        return this.ordersService.getOrdersByUser(req.user.id);
    }

    @Post(':id/validate')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('admin', 'tailor')
    async validateOrder(
        @Param('id') id: string,
        @Body() validateOrderDto: ValidateOrderDto,
    ) {
        return this.ordersService.validateOrder(+id, validateOrderDto);
    }

    @Post(':id/select-model')
    @UseGuards(JwtAuthGuard)
    async selectModel(
        @Param('id') id: string,
        @Body() selectModelDto: SelectModelDto,
        @Req() req: RequestWithUser,
    ) {
        // Vérifier que l'utilisateur est propriétaire de la commande
        const order = await this.ordersService.findOne(+id);
        if (!order) {
            throw new Error('Commande non trouvée');
        }
        if (order.userId !== req.user.id) {
            throw new Error('Non autorisé');
        }
        return this.ordersService.selectModel(+id, selectModelDto);
    }

    @Post(':id/customize')
    @UseGuards(JwtAuthGuard)
    async customizeOrder(
    @Param('id') id: string,
    @Body() dto: { fabric: string; color: string; details: any }
    ) {
        return this.ordersService.customizeOrder(+id, dto);
    }

    @Post(':id/generate-ai')
    @UseGuards(JwtAuthGuard)
    async generateAI(
        @Param('id') id: string,
        @Body() generateAiDto: GenerateAiDto,
        @Req() req: RequestWithUser,
    ) {
        // Vérifier que l'utilisateur est propriétaire de la commande
        const order = await this.ordersService.findOne(+id);
        if (!order) {
            throw new Error('Commande non trouvée');
        }
        if (order.userId !== req.user.id) {
            throw new Error('Non autorisé');
        }
        return this.ordersService.generateAI(+id, generateAiDto);
    }

    @Post(':id/pay')
    @UseGuards(JwtAuthGuard)
    async payOrder(@Param('id') id: string, @Body() dto: { method: string }) {
        return this.ordersService.payOrder(+id, dto.method);
    }
}
