import { BadRequestException, Injectable } from '@nestjs/common';
import { Character } from './classes/character';
import { Mage } from './classes/mage';
import { Warrior } from './classes/warrior';

type HeroType = 'warrior' | 'mage';

@Injectable()
export class GameService {
  private createHero(type: HeroType, name: string): Character {
    if (type === 'warrior') return new Warrior(name);
    if (type === 'mage') return new Mage(name);
    throw new BadRequestException("type faqat 'warrior' yoki 'mage' bo'lishi mumkin");
  }

  // Har xil qahramonlarni yaratib, bir-biriga qarshi jang qildirish
  battle(body: {
    hero1?: { type: HeroType; name: string };
    hero2?: { type: HeroType; name: string };
  }) {
    const h1 = this.createHero(body.hero1?.type ?? 'warrior', body.hero1?.name ?? 'Botir');
    const h2 = this.createHero(body.hero2?.type ?? 'mage', body.hero2?.name ?? 'Sehrgar');

    const log: string[] = [];
    let attacker = h1;
    let defender = h2;
    let round = 1;

    while (h1.isAlive() && h2.isAlive() && round <= 50) {
      // har 4-raundda hujum o'rniga himoya
      const action = round % 4 === 0 ? attacker.defend() : attacker.attack(defender);
      log.push(`${round}-raund: ${action}`);
      [attacker, defender] = [defender, attacker];
      round++;
    }

    const winner = h1.isAlive() && !h2.isAlive() ? h1 : h2.isAlive() && !h1.isAlive() ? h2 : null;
    return {
      heroes: [h1, h2],
      log,
      winner: winner ? `${winner.name} (${winner.type}) g'olib bo'ldi!` : 'Durang',
    };
  }
}
