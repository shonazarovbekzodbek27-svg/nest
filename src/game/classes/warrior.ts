import { Character } from './character';

export class Warrior extends Character {
  private rage = 0;

  constructor(name: string) {
    super(name, 120, 15);
  }

  get type(): string {
    return 'Warrior';
  }

  // Maxsus: har 3-zarbada "g'azab" bilan ikki barobar zarba
  attack(target: Character): string {
    this.rage++;
    const isRage = this.rage % 3 === 0;
    const dmg = target.takeDamage(isRage ? this.power * 2 : this.power);
    return `${this.name} qilich bilan ${isRage ? "G'AZABLI " : ''}zarba berdi → ${target.name} -${dmg} HP (${target.hp} qoldi)`;
  }

  defend(): string {
    this.isDefending = true;
    return `${this.name} qalqonini ko'tardi (keyingi zarba 2 barobar kuchsiz)`;
  }
}
