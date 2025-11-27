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
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const payment_entity_1 = require("./entities/payment.entity");
const order_entity_1 = require("../orders/entities/order.entity");
let PaymentsService = class PaymentsService {
    constructor(paymentsRepository, ordersRepository) {
        this.paymentsRepository = paymentsRepository;
        this.ordersRepository = ordersRepository;
    }
    async createMobileMoneyPayment(dto) {
        const order = await this.ordersRepository.findOne({ where: { id: dto.orderId } });
        if (!order) {
            throw new Error('Commande non trouvée');
        }
        const payment = this.paymentsRepository.create({
            orderId: dto.orderId,
            amount: order.totalAmount,
            paymentMethod: 'mobile_money',
            paymentProvider: dto.provider,
            status: payment_entity_1.PaymentStatus.PENDING,
        });
        const savedPayment = await this.paymentsRepository.save(payment);
        setTimeout(async () => {
            savedPayment.status = payment_entity_1.PaymentStatus.COMPLETED;
            savedPayment.transactionId = `TXN-${Date.now()}`;
            await this.paymentsRepository.save(savedPayment);
            order.paymentStatus = order_entity_1.PaymentStatus.PAID;
            await this.ordersRepository.save(order);
        }, 2000);
        return savedPayment;
    }
    async confirmPayment(paymentId, transactionId) {
        const payment = await this.paymentsRepository.findOne({ where: { id: paymentId } });
        if (!payment) {
            throw new Error('Paiement non trouvé');
        }
        payment.status = payment_entity_1.PaymentStatus.COMPLETED;
        payment.transactionId = transactionId;
        await this.paymentsRepository.save(payment);
        const order = await this.ordersRepository.findOne({ where: { id: payment.orderId } });
        if (order) {
            order.paymentStatus = order_entity_1.PaymentStatus.PAID;
            await this.ordersRepository.save(order);
        }
        return payment;
    }
    async getPaymentStatus(paymentId) {
        const payment = await this.paymentsRepository.findOne({ where: { id: paymentId } });
        if (!payment) {
            throw new Error('Paiement non trouvé');
        }
        return payment;
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(payment_entity_1.Payment)),
    __param(1, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], PaymentsService);
//# sourceMappingURL=payments.service.js.map