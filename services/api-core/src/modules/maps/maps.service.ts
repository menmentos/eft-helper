import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import GameMap from './map.entity.js';
@Injectable()
export class MapsService {
  constructor(@InjectRepository(GameMap) private repo: Repository<GameMap>) {}
  async list(){ return this.repo.find(); }
  async one(code: string){ return this.repo.findOne({ where: { code } }); }
}
