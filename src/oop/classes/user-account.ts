// 2.2 public / private / protected: UserAccount
export class UserAccount {
  public username: string;
  private password: string;
  protected isActive: boolean = true;

  constructor(username: string, password: string) {
    this.username = username;
    this.password = password;
  }

  changePassword(oldPassword: string, newPassword: string): string {
    if (oldPassword !== this.password) return "Eski parol noto'g'ri";
    if (newPassword.length < 6) return "Yangi parol kamida 6 ta belgidan iborat bo'lsin";
    this.password = newPassword;
    return "Parol muvaffaqiyatli o'zgartirildi";
  }

  // protected: faqat shu class va undan meros olganlar ichida ishlatiladi
  protected checkActive(): boolean {
    return this.isActive;
  }

  deactivate(): void {
    this.isActive = false;
  }

  getStatus(): string {
    return this.checkActive()
      ? `${this.username} hisobi faol`
      : `${this.username} hisobi faol emas`;
  }
}
