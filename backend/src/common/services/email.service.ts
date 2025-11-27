import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class EmailService {
  constructor(private configService: ConfigService) {}

  async sendEmail(to: string, subject: string, html: string): Promise<void> {
    // Pour le MVP, on simule l'envoi d'email
    // Dans un vrai projet, utiliser SendGrid, Mailgun, ou un service similaire
    console.log('📧 Email envoyé:', { to, subject });
    console.log('Contenu:', html);

    // Exemple d'intégration avec SendGrid (à décommenter et configurer)
    /*
    const sgMail = require('@sendgrid/mail');
    sgMail.setApiKey(this.configService.get<string>('SENDGRID_API_KEY'));
    
    await sgMail.send({
      to,
      from: this.configService.get<string>('EMAIL_FROM'),
      subject,
      html,
    });
    */
  }

  async sendReservationConfirmation(
    email: string,
    firstName: string,
    reservationDate: string,
    reservationTime: string,
  ): Promise<void> {
    const html = `
      <h1>Confirmation de Réservation</h1>
      <p>Bonjour ${firstName},</p>
      <p>Votre réservation a été confirmée pour le ${reservationDate} à ${reservationTime}.</p>
      <p>Nous avons hâte de vous accueillir !</p>
      <p>Cordialement,<br>L'équipe du Restaurant Français</p>
    `;
    await this.sendEmail(email, 'Confirmation de Réservation', html);
  }

  async sendOrderConfirmation(
    email: string,
    firstName: string,
    orderNumber: string,
    totalAmount: number,
  ): Promise<void> {
    const html = `
      <h1>Confirmation de Commande</h1>
      <p>Bonjour ${firstName},</p>
      <p>Votre commande #${orderNumber} a été confirmée.</p>
      <p>Montant total: ${totalAmount.toLocaleString('fr-FR')} FCFA</p>
      <p>Vous recevrez un SMS lorsque votre commande sera prête.</p>
      <p>Cordialement,<br>L'équipe du Restaurant Français</p>
    `;
    await this.sendEmail(email, `Confirmation de Commande #${orderNumber}`, html);
  }

  async sendOrderStatusUpdate(
    email: string,
    firstName: string,
    orderNumber: string,
    status: string,
  ): Promise<void> {
    const statusMessages: Record<string, string> = {
      preparing: 'Votre commande est en cours de préparation.',
      ready: 'Votre commande est prête !',
      delivering: 'Votre commande est en cours de livraison.',
      delivered: 'Votre commande a été livrée. Bon appétit !',
    };

    const html = `
      <h1>Mise à jour de votre commande</h1>
      <p>Bonjour ${firstName},</p>
      <p>Votre commande #${orderNumber} : ${statusMessages[status] || status}</p>
      <p>Cordialement,<br>L'équipe du Restaurant Français</p>
    `;
    await this.sendEmail(email, `Mise à jour Commande #${orderNumber}`, html);
  }
}

