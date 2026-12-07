import { Body, Controller, Get, Post } from '@nestjs/common';
import { GameService } from './game.service';

@Controller('game')
export class GameController {
  constructor(private readonly gameService: GameService) {}

  // Standart jang: Warrior vs Mage
  @Get('battle')
  quickBattle() {
    return this.gameService.battle({});
  }

  // O'z qahramonlaringiz bilan jang
  @Post('battle')
  battle(@Body() body: { hero1?: { type: 'warrior' | 'mage'; name: string }; hero2?: { type: 'warrior' | 'mage'; name: string } }) {
    return this.gameService.battle(body ?? {});
  }
}
