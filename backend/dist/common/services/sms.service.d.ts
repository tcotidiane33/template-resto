import { ConfigService } from '@nestjs/config';
export declare class SmsService {
    private configService;
    constructor(configService: ConfigService);
    sendSms(phoneNumber: string, message: string): Promise<void>;
    sendOrderConfirmation(phoneNumber: string, orderNumber: string): Promise<void>;
    sendOrderReady(phoneNumber: string, orderNumber: string): Promise<void>;
    sendOrderDelivering(phoneNumber: string, orderNumber: string): Promise<void>;
}
