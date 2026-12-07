// ATM tizimi: interfeys + abstract class + Account
export interface IAccount {
  accountNumber: string;
  holderName: string;
  deposit(amount: number): string;
  withdraw(amount: number): string;
  checkBalance(): number;
}

export abstract class BaseAccount implements IAccount {
  protected balance: number;
  protected isOpen = true;

  constructor(
    public readonly accountNumber: string,
    public holderName: string,
    initialBalance = 0,
  ) {
    this.balance = initialBalance;
  }

  deposit(amount: number): string {
    this.ensureOpen();
    if (amount <= 0) throw new Error("Summa 0 dan katta bo'lishi kerak");
    this.balance += amount;
    return `${amount} so'm qo'shildi. Balans: ${this.balance}`;
  }

  withdraw(amount: number): string {
    this.ensureOpen();
    if (amount <= 0) throw new Error("Summa 0 dan katta bo'lishi kerak");
    if (amount > this.balance) throw new Error("Balansda yetarli mablag' yo'q");
    this.balance -= amount;
    return `${amount} so'm yechildi. Balans: ${this.balance}`;
  }

  checkBalance(): number {
    return this.balance;
  }

  get open(): boolean {
    return this.isOpen;
  }

  close(): void {
    this.isOpen = false;
  }

  protected ensureOpen(): void {
    if (!this.isOpen) throw new Error(`${this.accountNumber} hisobi yopilgan`);
  }

  abstract getRole(): string;
}

export class Account extends BaseAccount {
  getRole(): string {
    return 'account';
  }
}
