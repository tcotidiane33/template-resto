import { Product } from './product.entity';
export declare class Category {
    id: string;
    name: string;
    description: string;
    displayOrder: number;
    createdAt: Date;
    products: Product[];
}
