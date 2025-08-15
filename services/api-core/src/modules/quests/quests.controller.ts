import { Controller, Get, Query } from '@nestjs/common';
import { QuestsService } from './quests.service.js';
@Controller('quests')
export class QuestsController{ constructor(private s:QuestsService){}
  @Get() list(@Query('q') q?:string){ return this.s.list(q); }
}
