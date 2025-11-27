import { OrderType } from '../entities/order.entity';
declare class OrderItemDto {
    productId: string;
    quantity: number;
    specialInstructions?: string;
}
declare class DeliveryAddressDto {
    street: string;
    city: string;
    district: string;
    postalCode?: string;
    coordinates?: {
        lat: number;
        lng: number;
    };
}
export declare class CreateOrderDto {
    type: OrderType;
    items: OrderItemDto[];
    deliveryAddress?: DeliveryAddressDto;
    paymentMethod?: string;
    notes?: string;
}
export {};
