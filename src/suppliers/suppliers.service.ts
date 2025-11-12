import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import { ProductsService } from '../products/products.service';

@Injectable()
export class SuppliersService {
  private logger = new Logger(SuppliersService.name);

  constructor(private productsService: ProductsService) {}

  private endpoints = [
    { url: 'http://616d6bdb6dacbb001794ca17.mockapi.io/devnology/brazilian_provider', supplier: 'brazilian' },
    { url: 'http://616d6bdb6dacbb001794ca17.mockapi.io/devnology/european_provider', supplier: 'european' },
  ];

  async fetchAllAndUpsert() {
    for (const ep of this.endpoints) {
      try {
        const { data } = await axios.get(ep.url);
        const mapped = (data || []).map((item: any) => ({
          externalId: String(item.id ?? ''),
          supplier: ep.supplier,
          title: item.name ?? item.title ?? item.product_name ?? 'Sem título',
          description: item.description ?? item.info ?? '',
          price: parseFloat(item.price) || 0,
          imageUrl: item.image ?? item.avatar ?? item.imageUrl ?? null,
          rawPayload: item,
        }));
        await this.productsService.upsertMany(mapped);
      } catch (err) {
        this.logger.warn(`Failed to fetch ${ep.url}: ${err.message}`);
      }
    }
  }
}
