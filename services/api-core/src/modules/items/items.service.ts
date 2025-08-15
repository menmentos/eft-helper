import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import Item from './item.entity.js';
@Injectable()
export class ItemsService {
  constructor(@InjectRepository(Item) private repo: Repository<Item>) {}
  async list(q?: string) {
    if (q) return this.repo.find({ where: [{ name: ILike(`%${q}%`) }, { shortName: ILike(`%${q}%`) }] });
    return this.repo.find({ take: 1000 });
  }
}
