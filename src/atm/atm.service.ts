import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { AdminAccount } from './classes/admin-account';
import { CustomerAccount } from './classes/customer-account';

@Injectable()
export class AtmService {
  private admin = new AdminAccount('ADMIN-1', 'Bosh admin');
  private customers: CustomerAccount[] = [];

  constructor() {
    this.admin.addCustomer(this.customers, 'Ali Valiyev', 500000);
    this.admin.addCustomer(this.customers, 'Vali Aliyev', 200000);
  }

  // Admin: barcha mijozlar
  getAll() {
    return this.customers.map((c) => ({
      accountNumber: c.accountNumber,
      holderName: c.holderName,
      balance: c.checkBalance(),
      open: c.open,
    }));
  }

  // Admin: yangi foydalanuvchi qo'shish
  create(holderName: string, initialBalance: number) {
    if (!holderName) throw new BadRequestException('holderName majburiy');
    const c = this.admin.addCustomer(this.customers, holderName, initialBalance || 0);
    return { accountNumber: c.accountNumber, holderName: c.holderName, balance: c.checkBalance() };
  }

  // Admin: hisobni yopish
  adminClose(accountNumber: string) {
    return this.admin.closeAccount(this.find(accountNumber));
  }

  // Mijoz: o'z balansini ko'rish
  checkBalance(accountNumber: string) {
    const c = this.find(accountNumber);
    return { accountNumber, holderName: c.holderName, balance: c.checkBalance() };
  }

  deposit(accountNumber: string, amount: number) {
    return this.run(() => this.find(accountNumber).deposit(amount));
  }

  withdraw(accountNumber: string, amount: number) {
    return this.run(() => this.find(accountNumber).withdraw(amount));
  }

  // Mijoz: o'z hisobini yopish
  closeOwn(accountNumber: string) {
    return this.run(() => this.find(accountNumber).closeOwnAccount());
  }

  private find(accountNumber: string): CustomerAccount {
    const c = this.customers.find((x) => x.accountNumber === accountNumber);
    if (!c) throw new NotFoundException(`${accountNumber} hisobi topilmadi`);
    return c;
  }

  private run(fn: () => string) {
    try {
      return fn();
    } catch (e) {
      throw new BadRequestException((e as Error).message);
    }
  }
}
