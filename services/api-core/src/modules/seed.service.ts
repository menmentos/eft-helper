import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import Item from './items/item.entity.js';
import Quest from './quests/quest.entity.js';
import GameMap from './maps/map.entity.js';
import Price from './prices/price.entity.js';

@Injectable()
export class SeedService implements OnModuleInit {
  constructor(
    @InjectRepository(Item) private items: Repository<Item>,
    @InjectRepository(Quest) private quests: Repository<Quest>,
    @InjectRepository(GameMap) private maps: Repository<GameMap>,
    @InjectRepository(Price) private prices: Repository<Price>,
  ) {}
  async onModuleInit() {
    if (await this.maps.count()) return;
    await this.maps.save([
      this.maps.create({ code:'customs', title:'Customs', bounds:{min:[0,0],max:[1000,1000]}, layers:[{type:'extract',title:'ZB-1011',x:120,y:850}] }),
      this.maps.create({ code:'woods', title:'Woods', bounds:{min:[0,0],max:[1000,1000]}, layers:[{type:'extract',title:'RUAF Roadblock',x:900,y:160}] }),
    ]);
    await this.items.save([
      this.items.create({ name:'LEDX', shortName:'LEDX', slots:2, fleaPrice:800000, traderPrice:500000, valueScore:95 }),
      this.items.create({ name:'Graphics Card', shortName:'GPU', slots:2, fleaPrice:400000, traderPrice:120000, valueScore:70 }),
    ]);
    await this.quests.save([
      this.quests.create({ title:'Debut', giver:'Prapor', objective:'Eliminate 5 Scavs on Customs and hand over two MP-133', steps:[{mapId:'customs', action:'Eliminate scavs', note:'Dorms & Construction'}] }),
    ]);
    const now = new Date();
    await this.prices.save([
      this.prices.create({ itemName:'LEDX', fleaPrice:800000, traderPrice:500000, ts: now }),
      this.prices.create({ itemName:'GPU', fleaPrice:400000, traderPrice:120000, ts: now }),
    ]);
    console.log('[api-core:seed] inserted mock data');
  }
}
