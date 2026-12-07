// 1.1 Oddiy class: Car
export class Car {
  model: string;
  year: number;
  color: string;

  constructor(model: string, year: number, color: string = 'oq') {
    this.model = model;
    this.year = year;
    this.color = color;
  }

  changeColor(newColor: string): void {
    this.color = newColor;
  }

  displayInfo(): string {
    return `Mashina: ${this.model}, yili: ${this.year}, rangi: ${this.color}`;
  }
}
