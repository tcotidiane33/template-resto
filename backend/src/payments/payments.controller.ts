import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { PaymentsService, MobileMoneyPaymentDto } from './payments.service';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('payments')
@Controller('payments')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('mobile-money')
  @ApiOperation({ summary: 'Créer un paiement Mobile Money' })
  async createMobileMoneyPayment(@Body() dto: MobileMoneyPaymentDto) {
    return this.paymentsService.createMobileMoneyPayment(dto);
  }

  @Post(':id/confirm')
  @ApiOperation({ summary: 'Confirmer un paiement' })
  async confirmPayment(
    @Param('id') id: string,
    @Body('transactionId') transactionId: string,
  ) {
    return this.paymentsService.confirmPayment(id, transactionId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtenir le statut d\'un paiement' })
  async getPaymentStatus(@Param('id') id: string) {
    return this.paymentsService.getPaymentStatus(id);
  }
}

