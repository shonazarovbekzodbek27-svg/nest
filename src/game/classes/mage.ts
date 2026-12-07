import { Character } from './character';

export class Mage extends Character {
  private mana = 50;

  constructor(name: string) {
    super(name, 90, 10);
  }

  get type(): string {
    return 'Mage';
  }

  // Maxsus: mana yetsa olovli shar (3x zarba), bo'lmasa oddiy sehr
  attack(target: Character): string {
    if (this.mana >= 20) {
      this.mana -= 20;
      const dmg = target.takeDamage(this.power * 3);
      return `${this.name} olovli shar otdi → ${target.name} -${dmg} HP (${target.hp} qoldi), mana: ${this.mana}`;
    }
    this.mana += 10;
    const dmg = target.takeDamage(this.power);
    return `${this.name} oddiy sehr ishlatdi → ${target.name} -${dmg} HP (${target.hp} qoldi), mana: ${this.mana}`;
  }

  defend(): string {
    this.isDefending = true;
    this.health = Math.min(this.maxHealth, this.health + 10);
    return `${this.name} sehrli to'siq qo'ydi va +10 HP tikladi (${this.health})`;
  }
}
