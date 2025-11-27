import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class SmsService {
  constructor(private configService: ConfigService) {}

  async sendSms(phoneNumber: string, message: string): Promise<void> {
    // Pour le MVP, on simule l'envoi de SMS
    // Dans un vrai projet, utiliser Twilio, un service local, ou l'API du provider
    console.log('📱 SMS envoyé:', { phoneNumber, message });

    // Exemple d'intégration avec Twilio (à décommenter et configurer)
    /*
    const twilio = require('twilio');
    const client = twilio(
      this.configService.get<string>('TWILIO_ACCOUNT_SID'),
      this.configService.get<string>('TWILIO_AUTH_TOKEN')
    );

    await client.messages.create({
      body: message,
      to: phoneNumber,
      from: this.configService.get<string>('TWILIO_PHONE_NUMBER'),
    });
    */
  }

  async sendOrderConfirmation(phoneNumber: string, orderNumber: string): Promise<void> {
    const message = `[Restaurant Français] Votre commande #${orderNumber} a été confirmée. Vous recevrez un SMS quand elle sera prête.`;
    await this.sendSms(phoneNumber, message);
  }

  async sendOrderReady(phoneNumber: string, orderNumber: string): Promise<void> {
    const message = `[Restaurant Français] Votre commande #${orderNumber} est prête ! Vous pouvez venir la récupérer.`;
    await this.sendSms(phoneNumber, message);
  }

  async sendOrderDelivering(phoneNumber: string, orderNumber: string): Promise<void> {
    const message = `[Restaurant Français] Votre commande #${orderNumber} est en cours de livraison. Le livreur arrivera bientôt !`;
    await this.sendSms(phoneNumber, message);
  }
}

