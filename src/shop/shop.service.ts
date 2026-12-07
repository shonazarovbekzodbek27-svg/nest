import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { DiscountedProduct, Product } from './classes/product';

@Injectable()
export class ShopService {
  private products: Product[] = [
    new Product('Telefon', 3000000, 'Elektronika'),
    new DiscountedProduct('Noutbuk', 9000000, 'Elektronika', 15),
    new Product('Futbolka', 120000, 'Kiyim'),
    new DiscountedProduct('Krossovka', 600000, 'Kiyim', 20),
  ];

  getAll(category?: string) {
    return category
      ? this.products.filter((p) => p.category.toLowerCase() === category.toLowerCase())
      : this.products;
  }

  getOne(id: number) {
    const p = this.products.find((x) => x.id === id);
    if (!p) throw new NotFoundException(`Mahsulot #${id} topilmadi`);
    return p;
  }

  create(body: { name: string; price: number; category: string; discountPercent?: number }) {
    const price = Number(body.price);
    if (!body.name || !body.category || !(price > 0)) {
      throw new BadRequestException("name, category va price (> 0) majburiy");
    }
    const discount = Number(body.discountPercent ?? 0);
    const product =
      discount > 0
        ? new DiscountedProduct(body.name, price, body.category, discount)
        : new Product(body.name, price, body.category);
    this.products.push(product);
    return product;
  }

  // Har xil mahsulotlar uchun hisob-kitob
  checkout(items: { id: number; quantity: number }[]) {
    if (!Array.isArray(items) || items.length === 0) {
      throw new BadRequestException("items bo'sh bo'lmasligi kerak");
    }
    const lines = items.map(({ id, quantity }) => {
      const p = this.getOne(Number(id));
      const qty = Number(quantity) || 1;
      return {
        name: p.name,
        quantity: qty,
        unitPrice: p.price,
        finalUnitPrice: p.getFinalPrice(),
        lineTotal: p.getFinalPrice() * qty,
        saved: (p.price - p.getFinalPrice()) * qty,
      };
    });
    return {
      lines,
      total: lines.reduce((s, l) => s + l.lineTotal, 0),
      totalSaved: lines.reduce((s, l) => s + l.saved, 0),
    };
  }
}
