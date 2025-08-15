import { Controller, Get } from '@nestjs/common';
import { PricesService } from './prices.service.js';
@Controller('prices')
export class PricesController{ constructor(private s:PricesService){}
  @Get('latest') latest(){ return this.s.latest(); }
}
