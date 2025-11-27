import { User } from '../../users/entities/user.entity';
export declare enum ReservationStatus {
    PENDING = "pending",
    CONFIRMED = "confirmed",
    CANCELLED = "cancelled",
    COMPLETED = "completed"
}
export declare class Reservation {
    id: string;
    userId: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    reservationDate: Date;
    reservationTime: string;
    numberOfGuests: number;
    status: ReservationStatus;
    specialRequests: string;
    createdAt: Date;
    updatedAt: Date;
    user: User;
}
