import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import GameMap from './map.entity.js';
import { MapsService } from './maps.service.js';
import { MapsController } from './maps.controller.js';
@Module({ imports: [TypeOrmModule.forFeature([GameMap])], providers: [MapsService], controllers: [MapsController] })
export class MapsModule {}
