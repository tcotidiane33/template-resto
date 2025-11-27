"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const order_entity_1 = require("./entities/order.entity");
const order_item_entity_1 = require("./entities/order-item.entity");
const product_entity_1 = require("../products/entities/product.entity");
const crypto_1 = require("crypto");
const email_service_1 = require("../common/services/email.service");
const sms_service_1 = require("../common/services/sms.service");
const users_service_1 = require("../users/users.service");
let OrdersService = class OrdersService {
    constructor(ordersRepository, orderItemsRepository, productsRepository, emailService, smsService, usersService) {
        this.ordersRepository = ordersRepository;
        this.orderItemsRepository = orderItemsRepository;
        this.productsRepository = productsRepository;
        this.emailService = emailService;
        this.smsService = smsService;
        this.usersService = usersService;
    }
    async create(userId, createOrderDto) {
        const productIds = createOrderDto.items.map((item) => item.productId);
        const products = await this.productsRepository.findBy({
            id: (0, typeorm_2.In)(productIds),
        });
        if (products.length !== createOrderDto.items.length) {
            throw new common_1.BadRequestException('Un ou plusieurs produits sont introuvables');
        }
        let totalAmount = 0;
        const orderItems = [];
        for (const itemDto of createOrderDto.items) {
            const product = products.find((p) => p.id === itemDto.productId);
            if (!product) {
                throw new common_1.BadRequestException('Produit introuvable');
            }
            if (!product.available) {
                throw new common_1.BadRequestException(`Le produit ${product.name} n'est pas disponible`);
            }
            const subtotal = Number(product.price) * itemDto.quantity;
            totalAmount += subtotal;
            const orderItem = this.orderItemsRepository.create({
                productId: product.id,
                quantity: itemDto.quantity,
                unitPrice: Number(product.price),
                subtotal,
                specialInstructions: itemDto.specialInstructions,
            });
            orderItems.push(orderItem);
        }
        const deliveryFee = createOrderDto.type === 'delivery' ? 2000 : 0;
        totalAmount += deliveryFee;
        const randomStr = (0, crypto_1.randomBytes)(3).toString('hex').toUpperCase();
        const orderNumber = `CMD-${new Date().getFullYear()}-${randomStr}`;
        const order = this.ordersRepository.create({
            userId,
            orderNumber,
            type: createOrderDto.type,
            totalAmount,
            deliveryFee,
            deliveryAddress: createOrderDto.deliveryAddress,
            paymentMethod: createOrderDto.paymentMethod || 'cash',
            notes: createOrderDto.notes,
            items: orderItems,
        });
        const savedOrder = await this.ordersRepository.save(order);
        const orderWithUser = await this.findOne(savedOrder.id);
        if (orderWithUser.user) {
            try {
                await this.emailService.sendOrderConfirmation(orderWithUser.user.email, orderWithUser.user.firstName, orderWithUser.orderNumber, orderWithUser.totalAmount);
                if (orderWithUser.user.phone) {
                    await this.smsService.sendOrderConfirmation(orderWithUser.user.phone, orderWithUser.orderNumber);
                }
            }
            catch (error) {
                console.error('Error sending notifications:', error);
            }
        }
        return orderWithUser;
    }
    async findAll(userId) {
        const where = userId ? { userId } : {};
        return this.ordersRepository.find({
            where,
            relations: ['items', 'items.product', 'user'],
            order: { createdAt: 'DESC' },
        });
    }
    async findOne(id) {
        const order = await this.ordersRepository.findOne({
            where: { id },
            relations: ['items', 'items.product', 'user'],
        });
        if (!order) {
            throw new common_1.NotFoundException('Commande non trouvée');
        }
        return order;
    }
    async updateStatus(id, status) {
        const order = await this.findOne(id);
        const oldStatus = order.status;
        order.status = status;
        const updatedOrder = await this.ordersRepository.save(order);
        if (order.user && oldStatus !== status) {
            try {
                await this.emailService.sendOrderStatusUpdate(order.user.email, order.user.firstName, order.orderNumber, status);
                if (order.user.phone) {
                    if (status === order_entity_1.OrderStatus.READY) {
                        await this.smsService.sendOrderReady(order.user.phone, order.orderNumber);
                    }
                    else if (status === order_entity_1.OrderStatus.DELIVERING) {
                        await this.smsService.sendOrderDelivering(order.user.phone, order.orderNumber);
                    }
                }
            }
            catch (error) {
                console.error('Error sending notifications:', error);
            }
        }
        return updatedOrder;
    }
    async cancel(id) {
        const order = await this.findOne(id);
        if (order.status === order_entity_1.OrderStatus.DELIVERED || order.status === order_entity_1.OrderStatus.CANCELLED) {
            throw new common_1.BadRequestException('Impossible d\'annuler cette commande');
        }
        order.status = order_entity_1.OrderStatus.CANCELLED;
        return this.ordersRepository.save(order);
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __param(1, (0, typeorm_1.InjectRepository)(order_item_entity_1.OrderItem)),
    __param(2, (0, typeorm_1.InjectRepository)(product_entity_1.Product)),
    __param(5, (0, common_1.Inject)((0, common_1.forwardRef)(() => users_service_1.UsersService))),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        email_service_1.EmailService,
        sms_service_1.SmsService,
        users_service_1.UsersService])
], OrdersService);
//# sourceMappingURL=orders.service.js.map