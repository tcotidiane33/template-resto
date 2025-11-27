import { ReservationsService } from './reservations.service';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { User } from '../users/entities/user.entity';
export declare class ReservationsController {
    private readonly reservationsService;
    constructor(reservationsService: ReservationsService);
    create(createReservationDto: CreateReservationDto, user?: User): Promise<import("./entities/reservation.entity").Reservation>;
    findAll(user: User): Promise<import("./entities/reservation.entity").Reservation[]>;
    checkAvailability(date: string, time: string): Promise<{
        available: boolean;
    }>;
    findOne(id: string): Promise<import("./entities/reservation.entity").Reservation>;
    update(id: string, updateData: Partial<CreateReservationDto>): Promise<import("./entities/reservation.entity").Reservation>;
    cancel(id: string): Promise<import("./entities/reservation.entity").Reservation>;
}
