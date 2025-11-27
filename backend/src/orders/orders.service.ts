import { Injectable, NotFoundException, BadRequestException, Inject, forwardRef } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Order, OrderStatus } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { Product } from '../products/entities/product.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { randomBytes } from 'crypto';
import { EmailService } from '../common/services/email.service';
import { SmsService } from '../common/services/sms.service';
import { UsersService } from '../users/users.service';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private ordersRepository: Repository<Order>,
    @InjectRepository(OrderItem)
    private orderItemsRepository: Repository<OrderItem>,
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
    private emailService: EmailService,
    private smsService: SmsService,
    @Inject(forwardRef(() => UsersService))
    private usersService: UsersService,
  ) {}

  async create(userId: string, createOrderDto: CreateOrderDto): Promise<Order> {
    // Vérifier que tous les produits existent et sont disponibles
    const productIds = createOrderDto.items.map((item) => item.productId);
    const products = await this.productsRepository.findBy({
      id: In(productIds),
    });

    if (products.length !== createOrderDto.items.length) {
      throw new BadRequestException('Un ou plusieurs produits sont introuvables');
    }

    // Calculer le total
    let totalAmount = 0;
    const orderItems: OrderItem[] = [];

    for (const itemDto of createOrderDto.items) {
      const product = products.find((p) => p.id === itemDto.productId);
      if (!product) {
        throw new BadRequestException('Produit introuvable');
      }
      if (!product.available) {
        throw new BadRequestException(`Le produit ${product.name} n'est pas disponible`);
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

    // Ajouter les frais de livraison si nécessaire
    const deliveryFee = createOrderDto.type === 'delivery' ? 2000 : 0;
    totalAmount += deliveryFee;

    // Générer un numéro de commande unique
    const randomStr = randomBytes(3).toString('hex').toUpperCase();
    const orderNumber = `CMD-${new Date().getFullYear()}-${randomStr}`;

    // Créer la commande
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

    // Envoyer les notifications
    if (orderWithUser.user) {
      try {
        await this.emailService.sendOrderConfirmation(
          orderWithUser.user.email,
          orderWithUser.user.firstName,
          orderWithUser.orderNumber,
          orderWithUser.totalAmount,
        );
        if (orderWithUser.user.phone) {
          await this.smsService.sendOrderConfirmation(
            orderWithUser.user.phone,
            orderWithUser.orderNumber,
          );
        }
      } catch (error) {
        console.error('Error sending notifications:', error);
      }
    }

    return orderWithUser;
  }

  async findAll(userId?: string): Promise<Order[]> {
    const where = userId ? { userId } : {};
    return this.ordersRepository.find({
      where,
      relations: ['items', 'items.product', 'user'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Order> {
    const order = await this.ordersRepository.findOne({
      where: { id },
      relations: ['items', 'items.product', 'user'],
    });
    if (!order) {
      throw new NotFoundException('Commande non trouvée');
    }
    return order;
  }

  async updateStatus(id: string, status: OrderStatus): Promise<Order> {
    const order = await this.findOne(id);
    const oldStatus = order.status;
    order.status = status;
    const updatedOrder = await this.ordersRepository.save(order);

    // Envoyer les notifications selon le nouveau statut
    if (order.user && oldStatus !== status) {
      try {
        await this.emailService.sendOrderStatusUpdate(
          order.user.email,
          order.user.firstName,
          order.orderNumber,
          status,
        );
        if (order.user.phone) {
          if (status === OrderStatus.READY) {
            await this.smsService.sendOrderReady(order.user.phone, order.orderNumber);
          } else if (status === OrderStatus.DELIVERING) {
            await this.smsService.sendOrderDelivering(order.user.phone, order.orderNumber);
          }
        }
      } catch (error) {
        console.error('Error sending notifications:', error);
      }
    }

    return updatedOrder;
  }

  async cancel(id: string): Promise<Order> {
    const order = await this.findOne(id);
    if (order.status === OrderStatus.DELIVERED || order.status === OrderStatus.CANCELLED) {
      throw new BadRequestException('Impossible d\'annuler cette commande');
    }
    order.status = OrderStatus.CANCELLED;
    return this.ordersRepository.save(order);
  }
}
