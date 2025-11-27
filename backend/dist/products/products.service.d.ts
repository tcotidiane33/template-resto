import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { Category } from './entities/category.entity';
export declare class ProductsService {
    private productsRepository;
    private categoriesRepository;
    constructor(productsRepository: Repository<Product>, categoriesRepository: Repository<Category>);
    findAll(): Promise<Product[]>;
    findOne(id: string): Promise<Product>;
    findByCategory(categoryId: string): Promise<Product[]>;
    search(query: string): Promise<Product[]>;
    getCategories(): Promise<Category[]>;
}
