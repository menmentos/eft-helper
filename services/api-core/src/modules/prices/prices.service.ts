import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import Price from './price.entity.js';
@Injectable()
export class PricesService {
  constructor(@InjectRepository(Price) private repo: Repository<Price>) {}
  async latest(){ return this.repo.find({ order: { ts: 'DESC' }, take: 200 }); }
}
