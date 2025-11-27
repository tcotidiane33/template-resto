import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { ProductsService } from './products.service';

@ApiTags('products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  @ApiOperation({ summary: 'Obtenir tous les produits disponibles' })
  async findAll() {
    return this.productsService.findAll();
  }

  @Get('categories')
  @ApiOperation({ summary: 'Obtenir toutes les catégories' })
  async getCategories() {
    return this.productsService.getCategories();
  }

  @Get('search')
  @ApiOperation({ summary: 'Rechercher des produits' })
  @ApiQuery({ name: 'q', required: true, description: 'Terme de recherche' })
  async search(@Query('q') query: string) {
    return this.productsService.search(query);
  }

  @Get('category/:categoryId')
  @ApiOperation({ summary: 'Obtenir les produits d\'une catégorie' })
  async findByCategory(@Param('categoryId') categoryId: string) {
    return this.productsService.findByCategory(categoryId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtenir un produit par ID' })
  async findOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }
}

