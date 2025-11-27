export declare class DeliveryZone {
    id: string;
    name: string;
    description: string;
    deliveryFee: number;
    estimatedTime: number;
    polygonCoordinates: Array<{
        lat: number;
        lng: number;
    }>;
    active: boolean;
    createdAt: Date;
}
