import { Repository } from 'typeorm';
import { Reservation } from './entities/reservation.entity';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { EmailService } from '../common/services/email.service';
export declare class ReservationsService {
    private reservationsRepository;
    private emailService;
    constructor(reservationsRepository: Repository<Reservation>, emailService: EmailService);
    create(userId: string | null, createReservationDto: CreateReservationDto): Promise<Reservation>;
    findAll(userId?: string): Promise<Reservation[]>;
    findOne(id: string): Promise<Reservation>;
    update(id: string, updateData: Partial<Reservation>): Promise<Reservation>;
    cancel(id: string): Promise<Reservation>;
    checkAvailability(date: string, time: string): Promise<boolean>;
}
