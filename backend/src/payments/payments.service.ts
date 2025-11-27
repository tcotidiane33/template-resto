import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment, PaymentStatus } from './entities/payment.entity';
import { Order, PaymentStatus as OrderPaymentStatus } from '../orders/entities/order.entity';

export interface MobileMoneyPaymentDto {
  orderId: string;
  phoneNumber: string;
  provider: 'orange' | 'mtn';
}

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment)
    private paymentsRepository: Repository<Payment>,
    @InjectRepository(Order)
    private ordersRepository: Repository<Order>,
  ) {}

  async createMobileMoneyPayment(dto: MobileMoneyPaymentDto): Promise<Payment> {
    const order = await this.ordersRepository.findOne({ where: { id: dto.orderId } });
    if (!order) {
      throw new Error('Commande non trouvée');
    }

    // Simuler le processus de paiement Mobile Money
    // Dans un vrai projet, on appellerait l'API du provider (Orange Money / MTN)
    const payment = this.paymentsRepository.create({
      orderId: dto.orderId,
      amount: order.totalAmount,
      paymentMethod: 'mobile_money',
      paymentProvider: dto.provider,
      status: PaymentStatus.PENDING,
    });

    const savedPayment = await this.paymentsRepository.save(payment);

    // Simuler la confirmation du paiement (dans la vraie implémentation, ce serait via webhook)
    // Pour le MVP, on simule un succès après 2 secondes
    setTimeout(async () => {
      savedPayment.status = PaymentStatus.COMPLETED;
      savedPayment.transactionId = `TXN-${Date.now()}`;
      await this.paymentsRepository.save(savedPayment);

      // Mettre à jour le statut de la commande
      order.paymentStatus = OrderPaymentStatus.PAID;
      await this.ordersRepository.save(order);
    }, 2000);

    return savedPayment;
  }

  async confirmPayment(paymentId: string, transactionId: string): Promise<Payment> {
    const payment = await this.paymentsRepository.findOne({ where: { id: paymentId } });
    if (!payment) {
      throw new Error('Paiement non trouvé');
    }

    payment.status = PaymentStatus.COMPLETED;
    payment.transactionId = transactionId;
    await this.paymentsRepository.save(payment);

    // Mettre à jour le statut de la commande
    const order = await this.ordersRepository.findOne({ where: { id: payment.orderId } });
    if (order) {
      order.paymentStatus = OrderPaymentStatus.PAID;
      await this.ordersRepository.save(order);
    }

    return payment;
  }

  async getPaymentStatus(paymentId: string): Promise<Payment> {
    const payment = await this.paymentsRepository.findOne({ where: { id: paymentId } });
    if (!payment) {
      throw new Error('Paiement non trouvé');
    }
    return payment;
  }
}

