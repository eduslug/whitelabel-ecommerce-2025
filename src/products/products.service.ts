import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '../clients/entities/product.entity'; 






@Injectable()
export class ProductsService {
  constructor(@InjectRepository(Product) private repo: Repository<Product>) {}

  async findAll(q?: { search?: string; supplier?: string; limit?: number; offset?: number }) {
    const qb = this.repo.createQueryBuilder('p');
    if (q?.search) qb.where('p.title ILIKE :q OR p.description ILIKE :q', { q: `%${q.search}%` });
    if (q?.supplier) qb.andWhere('p.supplier = :supplier', { supplier: q.supplier });
    qb.orderBy('p.createdAt', 'DESC');
    if (q?.limit) qb.limit(q.limit);
    if (q?.offset) qb.offset(q.offset);
    return qb.getMany();
  }

  async upsertMany(items: Partial<Product>[]) {
    for (const it of items) {
      const existing = await this.repo.findOne({ where: { supplier: it.supplier, externalId: it.externalId } });
      if (existing) {
        Object.assign(existing, it);
        await this.repo.save(existing);
      } else {
        await this.repo.save(this.repo.create(it as any));
      }
    }
  }
}
