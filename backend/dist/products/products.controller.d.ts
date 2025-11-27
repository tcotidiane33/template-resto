import { ProductsService } from './products.service';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    findAll(): Promise<import("./entities/product.entity").Product[]>;
    getCategories(): Promise<import("./entities/category.entity").Category[]>;
    search(query: string): Promise<import("./entities/product.entity").Product[]>;
    findByCategory(categoryId: string): Promise<import("./entities/product.entity").Product[]>;
    findOne(id: string): Promise<import("./entities/product.entity").Product>;
}
