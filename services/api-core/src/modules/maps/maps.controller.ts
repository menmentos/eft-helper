import { Controller, Get, Param } from '@nestjs/common';
import { MapsService } from './maps.service.js';
@Controller('maps')
export class MapsController{ constructor(private s:MapsService){}
  @Get() list(){ return this.s.list(); }
  @Get(':code') one(@Param('code') code:string){ return this.s.one(code); }
}
