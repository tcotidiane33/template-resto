import { User } from '../../users/entities/user.entity';
import { Product } from '../../products/entities/product.entity';
export declare class Cart {
    id: string;
    userId: string;
    productId: string;
    quantity: number;
    specialInstructions: string;
    createdAt: Date;
    updatedAt: Date;
    user: User;
    product: Product;
}
