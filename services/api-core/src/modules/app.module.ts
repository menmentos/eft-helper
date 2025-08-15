import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from 'typeorm';
import { ItemsModule } from './items/items.module.js';
import { QuestsModule } from './quests/quests.module.js';
import { MapsModule } from './maps/maps.module.js';
import { PricesModule } from './prices/prices.module.js';
import { HealthController } from './health.controller.js';
import { SeedService } from './seed.service.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    (require('typeorm') as typeof import('typeorm')).TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'postgres',
        url: process.env.DATABASE_URL,
        autoLoadEntities: true,
        synchronize: true,
      }),
    }),
    ItemsModule, QuestsModule, MapsModule, PricesModule,
  ],
  controllers: [HealthController],
  providers: [SeedService],
})
export class AppModule {}
