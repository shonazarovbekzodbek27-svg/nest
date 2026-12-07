// 3.2 Ijara tizimi: RentalItem interfeysi, CarRental va HouseRental
export interface RentalItem {
  id: number;
  name: string;
  pricePerDay: number;
  rentItem(days: number): string;
  returnItem(): string;
}

export class CarRental implements RentalItem {
  private isRented = false;

  constructor(public id: number, public name: string, public pricePerDay: number) {}

  rentItem(days: number): string {
    if (this.isRented) return `${this.name} allaqachon ijarada`;
    this.isRented = true;
    return `${this.name} mashinasi ${days} kunga ijaraga berildi. Jami: ${days * this.pricePerDay} so'm`;
  }

  returnItem(): string {
    if (!this.isRented) return `${this.name} ijarada emas`;
    this.isRented = false;
    return `${this.name} mashinasi qaytarildi`;
  }
}

export class HouseRental implements RentalItem {
  private isRented = false;

  constructor(public id: number, public name: string, public pricePerDay: number) {}

  rentItem(days: number): string {
    if (this.isRented) return `${this.name} allaqachon ijarada`;
    this.isRented = true;
    return `${this.name} uyi ${days} kunga ijaraga berildi. Jami: ${days * this.pricePerDay} so'm`;
  }

  returnItem(): string {
    if (!this.isRented) return `${this.name} ijarada emas`;
    this.isRented = false;
    return `${this.name} uyi bo'shatildi`;
  }
}
