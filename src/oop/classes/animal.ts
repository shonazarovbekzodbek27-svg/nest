// 3.1 Interface + implements: Animal, Dog, Cat
export interface Animal {
  name: string;
  age: number;
  speak(): string;
}

export class Dog implements Animal {
  constructor(public name: string, public age: number) {}

  speak(): string {
    return `${this.name} (it, ${this.age} yosh): Vov-vov!`;
  }
}

export class Cat implements Animal {
  constructor(public name: string, public age: number) {}

  speak(): string {
    return `${this.name} (mushuk, ${this.age} yosh): Miyov!`;
  }
}
