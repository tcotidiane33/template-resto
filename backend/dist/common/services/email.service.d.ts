import { ConfigService } from '@nestjs/config';
export declare class EmailService {
    private configService;
    constructor(configService: ConfigService);
    sendEmail(to: string, subject: string, html: string): Promise<void>;
    sendReservationConfirmation(email: string, firstName: string, reservationDate: string, reservationTime: string): Promise<void>;
    sendOrderConfirmation(email: string, firstName: string, orderNumber: string, totalAmount: number): Promise<void>;
    sendOrderStatusUpdate(email: string, firstName: string, orderNumber: string, status: string): Promise<void>;
}
