import { Order } from '../../orders/entities/order.entity';
import { Reservation } from '../../reservations/entities/reservation.entity';
import { Cart } from '../../orders/entities/cart.entity';
export declare enum UserRole {
    CUSTOMER = "customer",
    ADMIN = "admin",
    STAFF = "staff"
}
export declare class User {
    id: string;
    email: string;
    passwordHash: string;
    firstName: string;
    lastName: string;
    phone: string;
    role: UserRole;
    emailVerified: boolean;
    createdAt: Date;
    updatedAt: Date;
    orders: Order[];
    reservations: Reservation[];
    cartItems: Cart[];
}
