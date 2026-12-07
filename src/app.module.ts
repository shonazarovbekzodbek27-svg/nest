import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { OopModule } from './oop/oop.module';
import { AtmModule } from './atm/atm.module';
import { ShopModule } from './shop/shop.module';
import { GameModule } from './game/game.module';

@Module({
  imports: [OopModule, AtmModule, ShopModule, GameModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
