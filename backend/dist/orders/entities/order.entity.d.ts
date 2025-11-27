import { User } from '../../users/entities/user.entity';
import { OrderItem } from './order-item.entity';
import { Payment } from '../../payments/entities/payment.entity';
export declare enum OrderType {
    DELIVERY = "delivery",
    TAKEAWAY = "takeaway",
    DINE_IN = "dine_in"
}
export declare enum OrderStatus {
    PENDING = "pending",
    CONFIRMED = "confirmed",
    PREPARING = "preparing",
    READY = "ready",
    DELIVERING = "delivering",
    DELIVERED = "delivered",
    CANCELLED = "cancelled"
}
export declare enum PaymentStatus {
    PENDING = "pending",
    PAID = "paid",
    FAILED = "failed"
}
export declare class Order {
    id: string;
    userId: string;
    orderNumber: string;
    type: OrderType;
    status: OrderStatus;
    totalAmount: number;
    deliveryAddress: {
        street: string;
        city: string;
        district: string;
        postalCode?: string;
        coordinates?: {
            lat: number;
            lng: number;
        };
    };
    deliveryFee: number;
    paymentMethod: string;
    paymentStatus: PaymentStatus;
    notes: string;
    createdAt: Date;
    updatedAt: Date;
    user: User;
    items: OrderItem[];
    payments: Payment[];
}
