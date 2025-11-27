import { Category } from './category.entity';
import { OrderItem } from '../../orders/entities/order-item.entity';
import { Cart } from '../../orders/entities/cart.entity';
export declare class Product {
    id: string;
    name: string;
    description: string;
    price: number;
    categoryId: string;
    imageUrl: string;
    available: boolean;
    allergens: string[];
    createdAt: Date;
    updatedAt: Date;
    category: Category;
    orderItems: OrderItem[];
    cartItems: Cart[];
}
