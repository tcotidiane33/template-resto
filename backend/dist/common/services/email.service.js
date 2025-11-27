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
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
let EmailService = class EmailService {
    constructor(configService) {
        this.configService = configService;
    }
    async sendEmail(to, subject, html) {
        console.log('📧 Email envoyé:', { to, subject });
        console.log('Contenu:', html);
    }
    async sendReservationConfirmation(email, firstName, reservationDate, reservationTime) {
        const html = `
      <h1>Confirmation de Réservation</h1>
      <p>Bonjour ${firstName},</p>
      <p>Votre réservation a été confirmée pour le ${reservationDate} à ${reservationTime}.</p>
      <p>Nous avons hâte de vous accueillir !</p>
      <p>Cordialement,<br>L'équipe du Restaurant Français</p>
    `;
        await this.sendEmail(email, 'Confirmation de Réservation', html);
    }
    async sendOrderConfirmation(email, firstName, orderNumber, totalAmount) {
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
    async sendOrderStatusUpdate(email, firstName, orderNumber, status) {
        const statusMessages = {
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
};
exports.EmailService = EmailService;
exports.EmailService = EmailService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], EmailService);
//# sourceMappingURL=email.service.js.map