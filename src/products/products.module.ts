import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from '../clients/entities/product.entity';

import { SuppliersService } from '../suppliers/suppliers.service';

@Module({
  imports: [TypeOrmModule.forFeature([Product])],
  controllers: [ProductsController],
  providers: [ProductsService, SuppliersService],
  exports: [ProductsService],
})
export class ProductsModule {}
