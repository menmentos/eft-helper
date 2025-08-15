import { Controller, Get, Query } from '@nestjs/common';
import { ItemsService } from './items.service.js';
@Controller('items')
export class ItemsController{ constructor(private s:ItemsService){}
  @Get() list(@Query('q') q?:string){ return this.s.list(q); }
}
