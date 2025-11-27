"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservationsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const reservation_entity_1 = require("./entities/reservation.entity");
const email_service_1 = require("../common/services/email.service");
let ReservationsService = class ReservationsService {
    constructor(reservationsRepository, emailService) {
        this.reservationsRepository = reservationsRepository;
        this.emailService = emailService;
    }
    async create(userId, createReservationDto) {
        const reservation = this.reservationsRepository.create({
            userId,
            ...createReservationDto,
            reservationDate: new Date(createReservationDto.reservationDate),
        });
        const savedReservation = await this.reservationsRepository.save(reservation);
        try {
            await this.emailService.sendReservationConfirmation(savedReservation.email, savedReservation.firstName, createReservationDto.reservationDate, createReservationDto.reservationTime);
        }
        catch (error) {
            console.error('Error sending reservation confirmation email:', error);
        }
        return savedReservation;
    }
    async findAll(userId) {
        const where = userId ? { userId } : {};
        return this.reservationsRepository.find({
            where,
            order: { reservationDate: 'DESC', reservationTime: 'DESC' },
        });
    }
    async findOne(id) {
        const reservation = await this.reservationsRepository.findOne({ where: { id } });
        if (!reservation) {
            throw new common_1.NotFoundException('Réservation non trouvée');
        }
        return reservation;
    }
    async update(id, updateData) {
        const reservation = await this.findOne(id);
        Object.assign(reservation, updateData);
        return this.reservationsRepository.save(reservation);
    }
    async cancel(id) {
        const reservation = await this.findOne(id);
        reservation.status = reservation_entity_1.ReservationStatus.CANCELLED;
        return this.reservationsRepository.save(reservation);
    }
    async checkAvailability(date, time) {
        const reservationDate = new Date(date);
        const count = await this.reservationsRepository.count({
            where: {
                reservationDate,
                reservationTime: time,
                status: reservation_entity_1.ReservationStatus.CONFIRMED,
            },
        });
        return count < 10;
    }
};
exports.ReservationsService = ReservationsService;
exports.ReservationsService = ReservationsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(reservation_entity_1.Reservation)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        email_service_1.EmailService])
], ReservationsService);
//# sourceMappingURL=reservations.service.js.map