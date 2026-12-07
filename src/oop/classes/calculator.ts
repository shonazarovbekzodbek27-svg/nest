// 4.1 Abstract class: Calculator
export abstract class Calculator {
  abstract add(a: number, b: number): number;
  abstract subtract(a: number, b: number): number;
  abstract multiply(a: number, b: number): number;
}

export class SimpleCalculator extends Calculator {
  add(a: number, b: number): number {
    return a + b;
  }

  subtract(a: number, b: number): number {
    return a - b;
  }

  multiply(a: number, b: number): number {
    return a * b;
  }
}
