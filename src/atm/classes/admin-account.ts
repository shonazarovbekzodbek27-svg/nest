import { BaseAccount } from './account';
import { CustomerAccount } from './customer-account';

// Admin: yangi foydalanuvchi qo'shadi va istalgan hisobni yopa oladi
export class AdminAccount extends BaseAccount {
  private static nextNumber = 1000;

  getRole(): string {
    return 'admin';
  }

  addCustomer(store: CustomerAccount[], holderName: string, initialBalance = 0): CustomerAccount {
    const customer = new CustomerAccount(`ACC-${AdminAccount.nextNumber++}`, holderName, initialBalance);
    store.push(customer);
    return customer;
  }

  closeAccount(account: BaseAccount): string {
    if (!account.open) return `${account.accountNumber} allaqachon yopilgan`;
    account.close();
    return `Admin ${this.holderName} ${account.accountNumber} hisobini yopdi`;
  }
}
