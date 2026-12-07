// 5.1 static: Counter
export class Counter {
  static count = 0;

  constructor() {
    Counter.count++;
  }
}
