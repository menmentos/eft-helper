import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import Price from './price.entity.js';
import { PricesService } from './prices.service.js';
import { PricesController } from './prices.controller.js';
@Module({ imports: [TypeOrmModule.forFeature([Price])], providers: [PricesService], controllers: [PricesController] })
export class PricesModule {}
