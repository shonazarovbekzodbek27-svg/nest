// O'yin: Character abstract klassi
export abstract class Character {
  protected health: number;
  protected isDefending = false;

  constructor(
    public readonly name: string,
    protected maxHealth: number,
    protected power: number,
  ) {
    this.health = maxHealth;
  }

  abstract attack(target: Character): string;
  abstract defend(): string;
  abstract get type(): string;

  get hp(): number {
    return this.health;
  }

  isAlive(): boolean {
    return this.health > 0;
  }

  takeDamage(amount: number): number {
    const real = this.isDefending ? Math.floor(amount / 2) : amount;
    this.isDefending = false;
    this.health = Math.max(0, this.health - real);
    return real;
  }

  toJSON() {
    return { name: this.name, type: this.type, health: this.health, maxHealth: this.maxHealth };
  }
}
