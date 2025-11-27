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
exports.DeliveryZone = void 0;
const typeorm_1 = require("typeorm");
let DeliveryZone = class DeliveryZone {
};
exports.DeliveryZone = DeliveryZone;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], DeliveryZone.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], DeliveryZone.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], DeliveryZone.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'delivery_fee', type: 'decimal', precision: 10, scale: 2 }),
    __metadata("design:type", Number)
], DeliveryZone.prototype, "deliveryFee", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'estimated_time' }),
    __metadata("design:type", Number)
], DeliveryZone.prototype, "estimatedTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'polygon_coordinates', type: 'jsonb', nullable: true }),
    __metadata("design:type", Array)
], DeliveryZone.prototype, "polygonCoordinates", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: true }),
    __metadata("design:type", Boolean)
], DeliveryZone.prototype, "active", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], DeliveryZone.prototype, "createdAt", void 0);
exports.DeliveryZone = DeliveryZone = __decorate([
    (0, typeorm_1.Entity)('delivery_zones')
], DeliveryZone);
//# sourceMappingURL=delivery-zone.entity.js.map