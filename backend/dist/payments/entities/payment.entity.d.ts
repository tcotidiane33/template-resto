import { Order } from '../../orders/entities/order.entity';
export declare enum PaymentStatus {
    PENDING = "pending",
    COMPLETED = "completed",
    FAILED = "failed",
    REFUNDED = "refunded"
}
export declare class Payment {
    id: string;
    orderId: string;
    amount: number;
    paymentMethod: string;
    paymentProvider: string;
    transactionId: string;
    status: PaymentStatus;
    createdAt: Date;
    updatedAt: Date;
    order: Order;
}
