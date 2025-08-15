import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import Item from './item.entity.js';
import { ItemsService } from './items.service.js';
import { ItemsController } from './items.controller.js';
@Module({ imports: [TypeOrmModule.forFeature([Item])], providers: [ItemsService], controllers: [ItemsController] })
export class ItemsModule {}
