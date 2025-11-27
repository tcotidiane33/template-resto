import { Repository } from 'typeorm';
import { Payment } from './entities/payment.entity';
import { Order } from '../orders/entities/order.entity';
export interface MobileMoneyPaymentDto {
    orderId: string;
    phoneNumber: string;
    provider: 'orange' | 'mtn';
}
export declare class PaymentsService {
    private paymentsRepository;
    private ordersRepository;
    constructor(paymentsRepository: Repository<Payment>, ordersRepository: Repository<Order>);
    createMobileMoneyPayment(dto: MobileMoneyPaymentDto): Promise<Payment>;
    confirmPayment(paymentId: string, transactionId: string): Promise<Payment>;
    getPaymentStatus(paymentId: string): Promise<Payment>;
}
