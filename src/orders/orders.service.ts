import { Injectable, ForbiddenException, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto, OrderStatus } from './dto/update-order.dto';
import { ValidateOrderDto } from './dto/validate-order.dto';
import { SelectModelDto } from './dto/select-model.dto';
import { GenerateAiDto } from './dto/generate-ai.dto';

@Injectable()
export class OrdersService {
    constructor(private prisma: PrismaService) {}
    create(dto: CreateOrderDto, userId: number) {
        const orderData: any = {
            userId,
            measurementId: dto.measurementId,
            status: OrderStatus.VALIDATION_PENDING,
        };
        
        if (dto.modelId) {
            orderData.modelId = dto.modelId;
        }
        
        return this.prisma.order.create({
            data: orderData,
            include: {
                model: true,
                measurement: true,
                user: true,
            },
        });
    }
    getOrdersByUser(userId: number) {
    return this.prisma.order.findMany({
        where: { userId },
        include: {
        model: true,
        measurement: true,
        },
        orderBy: { createdAt: 'desc' },
    });
    }

    getAll() {
    return this.prisma.order.findMany({
        include: {
        user: true,
        model: true,
        measurement: true,
        },
        orderBy: { createdAt: 'desc' },
    });
    }

    findOne(id: number) {
        return this.prisma.order.findUnique({
            where: { id },
            include: {
                user: true,
                model: true,
                measurement: true,
            },
        });
    }

    async updateStatus(orderId: number, dto: UpdateOrderDto) {
        const order = await this.prisma.order.findUnique({
            where: { id: orderId },
            include: { user: true },
        });

        if (!order) {
            throw new NotFoundException('Commande non trouvée');
        }

        if (['COMPLETED', 'CANCELLED'].includes(order.status)) {
            throw new ForbiddenException('Impossible de modifier une commande terminée ou annulée');
        }

        const updatedOrder = await this.prisma.order.update({
            where: { id: orderId },
            data: { status: dto.status },
        });

        // Envoi d’un message WhatsApp (mock ici)
        if (order.user?.phoneNumber) {
            await this.sendWhatsAppMessage(order.user.phoneNumber, `🧵 Votre commande #${order.id} est maintenant : ${dto.status}`);
        }

        return updatedOrder;
    }

    private async sendWhatsAppMessage(phone: string, message: string) {
        console.log(`📲 [WhatsApp] To ${phone}: ${message}`);
        // À remplacer plus tard par une vraie intégration (Twilio, Gupshup, etc.)
    }

    async validateOrder(orderId: number, dto: ValidateOrderDto) {
        const order = await this.prisma.order.findUnique({
            where: { id: orderId },
            include: { user: true },
        });

        if (!order) {
            throw new NotFoundException('Commande non trouvée');
        }

        if (order.status !== OrderStatus.VALIDATION_PENDING) {
            throw new BadRequestException('La commande n\'est pas en attente de validation');
        }

        const newStatus = dto.isValid ? OrderStatus.VALIDATED : OrderStatus.CANCELLED;
        
        const updatedOrder = await this.prisma.order.update({
            where: { id: orderId },
            data: { 
                status: newStatus,
            },
            include: {
                model: true,
                measurement: true,
                user: true,
            },
        });

        // Notification WhatsApp
        if (order.user && 'phoneNumber' in order.user && order.user.phoneNumber) {
            const message = dto.isValid 
                ? `✅ Votre commande #${order.id} a été validée ! Vous pouvez maintenant choisir un modèle.`
                : `❌ Votre commande #${order.id} a été rejetée. ${dto.feedback || ''}`;
            await this.sendWhatsAppMessage(order.user.phoneNumber, message);
        }

        return updatedOrder;
    }

    async customizeOrder(orderId: number, dto: { fabric: string; color: string; details: any }) {
        return this.prisma.order.update({
            where: { id: orderId },
            data: {
            fabric: dto.fabric,
            color: dto.color,
            details: dto.details, // Ajoute ces champs dans ton modèle Order si besoin
            },
        });
    }

    async selectModel(orderId: number, dto: SelectModelDto) {
        const order = await this.prisma.order.findUnique({
            where: { id: orderId },
            include: { user: true },
        });

        if (!order) {
            throw new NotFoundException('Commande non trouvée');
        }

        if (order.status !== OrderStatus.VALIDATED) {
            throw new BadRequestException('La commande doit être validée avant de sélectionner un modèle');
        }

        // Vérifier que le modèle existe
        const model = await this.prisma.model.findUnique({
            where: { id: dto.modelId },
        });

        if (!model) {
            throw new NotFoundException('Modèle non trouvé');
        }

        const updatedOrder = await this.prisma.order.update({
            where: { id: orderId },
            data: { 
                modelId: dto.modelId,
                status: OrderStatus.MODEL_SELECTED,
            },
            include: {
                model: true,
                measurement: true,
                user: true,
            },
        });

        // Notification WhatsApp
        if (order.user && 'phoneNumber' in order.user && order.user.phoneNumber) {
            await this.sendWhatsAppMessage(order.user.phoneNumber, `👕 Modèle sélectionné pour votre commande #${order.id} : ${model.name}`);
        }

        return updatedOrder;
    }

    async generateAI(orderId: number, dto: GenerateAiDto) {
        const order = await this.prisma.order.findUnique({
            where: { id: orderId },
            include: { user: true, model: true },
        });

        if (!order) {
            throw new NotFoundException('Commande non trouvée');
        }

        if (order.status !== OrderStatus.MODEL_SELECTED) {
            throw new BadRequestException('Un modèle doit être sélectionné avant la génération IA');
        }

        // Simulation de génération IA (à remplacer par une vraie intégration)
        const aiGeneratedImageUrl = await this.generateAIImage(order, dto);

        const updatedOrder = await this.prisma.order.update({
            where: { id: orderId },
            data: { 
                aiGeneratedImageUrl,
                status: OrderStatus.AI_GENERATED,
            },
            include: {
                model: true,
                measurement: true,
                user: true,
            },
        });

        // Notification WhatsApp
        if (order.user && 'phoneNumber' in order.user && order.user.phoneNumber) {
            await this.sendWhatsAppMessage(order.user.phoneNumber, `🎨 Image IA générée pour votre commande #${order.id} ! Consultez votre espace client.`);
        }

        return updatedOrder;
    }

    private async generateAIImage(order: any, dto: GenerateAiDto): Promise<string> {
        // Simulation de génération IA
        // À remplacer par une vraie intégration (Stable Diffusion, DALL-E, etc.)
        console.log(`🎨 [AI Generation] Generating image for order #${order.id}`);
        console.log(`📝 Prompt: ${dto.prompt || 'Default prompt'}`);
        console.log(`🎨 Style: ${dto.style || 'Default style'}`);
        
        // Retourner une URL d'image simulée
        return `https://example.com/ai-generated-${order.id}-${Date.now()}.jpg`;
    }

    async payOrder(orderId: number, method: string) {
        // Appelle ici l’API Orange Money ou Wave selon le method
        // Simule le paiement pour l’instant
        return this.prisma.order.update({
            where: { id: orderId },
            data: { status: 'PAID', paymentMethod: method },
        });
    }
}
