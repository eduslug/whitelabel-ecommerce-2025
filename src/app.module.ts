import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientResolverMiddleware } from './middleware/client-resolver.middleware';
import { ClientsModule } from './clients/clients.module';
import { ProductsModule } from './products/products.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite', // ou 'postgres', 'mysql' — depende do seu banco
      database: 'db.sqlite', // caminho do arquivo se usar SQLite
      autoLoadEntities: true, // carrega todas as entidades automaticamente
      synchronize: true, // cria as tabelas automaticamente 
    }),
    ClientsModule,
    ProductsModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(ClientResolverMiddleware).forRoutes('*');
  }
}
