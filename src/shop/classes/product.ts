// Online do'kon: Product va DiscountedProduct
export class Product {
  private static nextId = 1;
  readonly id: number;

  constructor(
    public name: string,
    public price: number,
    public category: string,
  ) {
    this.id = Product.nextId++;
  }

  getFinalPrice(): number {
    return this.price;
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      category: this.category,
      price: this.price,
      finalPrice: this.getFinalPrice(),
    };
  }
}

export class DiscountedProduct extends Product {
  constructor(
    name: string,
    price: number,
    category: string,
    public discountPercent: number,
  ) {
    super(name, price, category);
  }

  // chegirma hisoblanadigan metod
  calculateDiscount(): number {
    return Math.round((this.price * this.discountPercent) / 100);
  }

  override getFinalPrice(): number {
    return this.price - this.calculateDiscount();
  }

  override toJSON() {
    return { ...super.toJSON(), discountPercent: this.discountPercent, discount: this.calculateDiscount() };
  }
}
