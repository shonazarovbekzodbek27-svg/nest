// 5.2 Singleton: faqat bitta obyekt yaratiladigan Logger
export class Logger {
  private static instance: Logger | null = null;
  private logs: string[] = [];

  // private constructor — tashqaridan `new Logger()` qilib bo'lmaydi
  private constructor() {}

  static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  log(message: string): void {
    this.logs.push(`[${new Date().toISOString()}] ${message}`);
  }

  getLogs(): string[] {
    return [...this.logs];
  }

  clear(): void {
    this.logs = [];
  }
}
