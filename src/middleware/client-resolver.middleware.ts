import { Injectable, NestMiddleware, UnauthorizedException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { DataSource } from 'typeorm';
import { Client } from '../clients/entities/client.entity';

@Injectable()
export class ClientResolverMiddleware implements NestMiddleware {
  constructor(private dataSource: DataSource) {}

  async use(req: Request, _res: Response, next: NextFunction) {
    const host = (req.headers.host || '').split(':')[0];
    if (!host) throw new UnauthorizedException('Host header missing');
    const repo = this.dataSource.getRepository(Client);
    const client = await repo.findOne({ where: { domain: host } });
    if (!client) throw new UnauthorizedException(`Client not found for host ${host}`);
    (req as any).client = client;
    next();
  }
}
