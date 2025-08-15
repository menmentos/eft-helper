import { Module } from '@nestjs/common';
import { BossGateway } from './boss.gateway.js';
import { TeamGateway } from './team.gateway.js';
@Module({ providers:[BossGateway, TeamGateway]}) export class AppModule{}
