// 4.2 Abstract class: Shape, Circle, Rectangle
export abstract class Shape {
  constructor(public name: string) {}

  abstract getArea(): number;
  abstract getPerimeter(): number;

  describe(): string {
    return `${this.name}: yuza = ${this.getArea().toFixed(2)}, perimetr = ${this.getPerimeter().toFixed(2)}`;
  }
}

export class Circle extends Shape {
  constructor(private radius: number) {
    super('Doira');
  }

  getArea(): number {
    return Math.PI * this.radius ** 2;
  }

  getPerimeter(): number {
    return 2 * Math.PI * this.radius;
  }
}

export class Rectangle extends Shape {
  constructor(private width: number, private height: number) {
    super("To'rtburchak");
  }

  getArea(): number {
    return this.width * this.height;
  }

  getPerimeter(): number {
    return 2 * (this.width + this.height);
  }
}
