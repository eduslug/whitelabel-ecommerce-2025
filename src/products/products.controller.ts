import { Controller, Get, Query, Post } from '@nestjs/common';
import { ProductsService } from './products.service';
import { SuppliersService } from '../suppliers/suppliers.service';

@Controller('products')
export class ProductsController {
  constructor(private productsService: ProductsService, private suppliersService: SuppliersService) {}

  @Get()
  async list(@Query() query) {
    return this.productsService.findAll({
      search: query.search,
      supplier: query.supplier,
      limit: query.limit ? Number(query.limit) : undefined,
      offset: query.offset ? Number(query.offset) : undefined,
    });
  }

  // admin / dev: popula/atualiza produtos a partir dos fornecedores
  @Post('refresh')
  async refresh() {
    await this.suppliersService.fetchAllAndUpsert();
    return { ok: true };
  }
}
