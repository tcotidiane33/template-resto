import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Reservation, ReservationStatus } from './entities/reservation.entity';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { EmailService } from '../common/services/email.service';

@Injectable()
export class ReservationsService {
  constructor(
    @InjectRepository(Reservation)
    private reservationsRepository: Repository<Reservation>,
    private emailService: EmailService,
  ) {}

  async create(userId: string | null, createReservationDto: CreateReservationDto): Promise<Reservation> {
    const reservation = this.reservationsRepository.create({
      userId,
      ...createReservationDto,
      reservationDate: new Date(createReservationDto.reservationDate),
    });

    const savedReservation = await this.reservationsRepository.save(reservation);

    // Envoyer l'email de confirmation
    try {
      await this.emailService.sendReservationConfirmation(
        savedReservation.email,
        savedReservation.firstName,
        createReservationDto.reservationDate,
        createReservationDto.reservationTime,
      );
    } catch (error) {
      console.error('Error sending reservation confirmation email:', error);
    }

    return savedReservation;
  }

  async findAll(userId?: string): Promise<Reservation[]> {
    const where = userId ? { userId } : {};
    return this.reservationsRepository.find({
      where,
      order: { reservationDate: 'DESC', reservationTime: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Reservation> {
    const reservation = await this.reservationsRepository.findOne({ where: { id } });
    if (!reservation) {
      throw new NotFoundException('Réservation non trouvée');
    }
    return reservation;
  }

  async update(id: string, updateData: Partial<Reservation>): Promise<Reservation> {
    const reservation = await this.findOne(id);
    Object.assign(reservation, updateData);
    return this.reservationsRepository.save(reservation);
  }

  async cancel(id: string): Promise<Reservation> {
    const reservation = await this.findOne(id);
    reservation.status = ReservationStatus.CANCELLED;
    return this.reservationsRepository.save(reservation);
  }

  async checkAvailability(date: string, time: string): Promise<boolean> {
    // Logique simple : vérifier s'il y a moins de 10 réservations à ce créneau
    const reservationDate = new Date(date);
    const count = await this.reservationsRepository.count({
      where: {
        reservationDate,
        reservationTime: time,
        status: ReservationStatus.CONFIRMED,
      },
    });
    return count < 10; // Maximum 10 réservations par créneau
  }
}

