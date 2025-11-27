import { PaymentsService, MobileMoneyPaymentDto } from './payments.service';
export declare class PaymentsController {
    private readonly paymentsService;
    constructor(paymentsService: PaymentsService);
    createMobileMoneyPayment(dto: MobileMoneyPaymentDto): Promise<import("./entities/payment.entity").Payment>;
    confirmPayment(id: string, transactionId: string): Promise<import("./entities/payment.entity").Payment>;
    getPaymentStatus(id: string): Promise<import("./entities/payment.entity").Payment>;
}
