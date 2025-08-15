import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import Quest from './quest.entity.js';
@Injectable()
export class QuestsService {
  constructor(@InjectRepository(Quest) private repo: Repository<Quest>) {}
  async list(q?: string) {
    if (q) return this.repo.find({ where: [{ title: ILike(`%${q}%`) }, { giver: ILike(`%${q}%`) }] });
    return this.repo.find({ take: 500 });
  }
}
