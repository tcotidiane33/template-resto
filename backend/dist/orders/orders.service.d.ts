import { Repository } from 'typeorm';
import { Order, OrderStatus } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { Product } from '../products/entities/product.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { EmailService } from '../common/services/email.service';
import { SmsService } from '../common/services/sms.service';
import { UsersService } from '../users/users.service';
export declare class OrdersService {
    private ordersRepository;
    private orderItemsRepository;
    private productsRepository;
    private emailService;
    private smsService;
    private usersService;
    constructor(ordersRepository: Repository<Order>, orderItemsRepository: Repository<OrderItem>, productsRepository: Repository<Product>, emailService: EmailService, smsService: SmsService, usersService: UsersService);
    create(userId: string, createOrderDto: CreateOrderDto): Promise<Order>;
    findAll(userId?: string): Promise<Order[]>;
    findOne(id: string): Promise<Order>;
    updateStatus(id: string, status: OrderStatus): Promise<Order>;
    cancel(id: string): Promise<Order>;
}
