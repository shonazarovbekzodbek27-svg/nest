import { BaseAccount } from './account';

// Mijoz: faqat o'z balansini ko'radi va o'z hisobini boshqaradi
export class CustomerAccount extends BaseAccount {
  getRole(): string {
    return 'customer';
  }

  closeOwnAccount(): string {
    this.ensureOpen();
    this.close();
    return `${this.holderName}, sizning ${this.accountNumber} hisobingiz yopildi`;
  }
}
