import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { ReservationsService } from './reservations.service';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { User } from '../users/entities/user.entity';

@ApiTags('reservations')
@Controller('reservations')
export class ReservationsController {
  constructor(private readonly reservationsService: ReservationsService) {}

  @Post()
  @ApiOperation({ summary: 'Créer une nouvelle réservation' })
  async create(
    @Body() createReservationDto: CreateReservationDto,
    @CurrentUser() user?: User,
  ) {
    return this.reservationsService.create(user?.id || null, createReservationDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obtenir toutes les réservations de l\'utilisateur' })
  async findAll(@CurrentUser() user: User) {
    return this.reservationsService.findAll(user.id);
  }

  @Get('availability')
  @ApiOperation({ summary: 'Vérifier la disponibilité d\'un créneau' })
  @ApiQuery({ name: 'date', required: true })
  @ApiQuery({ name: 'time', required: true })
  async checkAvailability(
    @Query('date') date: string,
    @Query('time') time: string,
  ) {
    const available = await this.reservationsService.checkAvailability(date, time);
    return { available };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtenir une réservation par ID' })
  async findOne(@Param('id') id: string) {
    return this.reservationsService.findOne(id);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Modifier une réservation' })
  async update(
    @Param('id') id: string,
    @Body() updateData: Partial<CreateReservationDto>,
  ) {
    const reservationUpdate: any = { ...updateData };
    if (updateData.reservationDate) {
      reservationUpdate.reservationDate = new Date(updateData.reservationDate);
    }
    return this.reservationsService.update(id, reservationUpdate);
  }

  @Post(':id/cancel')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Annuler une réservation' })
  async cancel(@Param('id') id: string) {
    return this.reservationsService.cancel(id);
  }
}

