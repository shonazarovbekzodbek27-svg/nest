// 2.1 private: BankAccount
export class BankAccount {
  private balance: number;

  constructor(public owner: string, initialBalance: number = 0) {
    this.balance = initialBalance;
  }

  deposit(amount: number): string {
    if (amount <= 0) return "Qo'shiladigan summa 0 dan katta bo'lishi kerak";
    this.balance += amount;
    return `${amount} so'm qo'shildi. Balans: ${this.balance}`;
  }

  withdraw(amount: number): string {
    if (amount <= 0) return "Yechiladigan summa 0 dan katta bo'lishi kerak";
    if (amount > this.balance) {
      return `Xatolik: balansda yetarli mablag' yo'q (balans: ${this.balance}, so'ralgan: ${amount})`;
    }
    this.balance -= amount;
    return `${amount} so'm yechildi. Balans: ${this.balance}`;
  }

  getBalance(): number {
    return this.balance;
  }
}
