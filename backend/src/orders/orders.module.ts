import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { Cart } from './entities/cart.entity';
import { Product } from '../products/entities/product.entity';
import { EmailService } from '../common/services/email.service';
import { SmsService } from '../common/services/sms.service';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [TypeOrmModule.forFeature([Order, OrderItem, Cart, Product]), UsersModule],
  controllers: [OrdersController],
  providers: [OrdersService, EmailService, SmsService],
  exports: [OrdersService],
})
export class OrdersModule {}

