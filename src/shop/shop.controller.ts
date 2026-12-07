import { Body, Controller, Get, Param, ParseIntPipe, Post, Query } from '@nestjs/common';
import { ShopService } from './shop.service';

@Controller('shop')
export class ShopController {
  constructor(private readonly shopService: ShopService) {}

  @Get('products')
  getAll(@Query('category') category?: string) {
    return this.shopService.getAll(category);
  }

  @Get('products/:id')
  getOne(@Param('id', ParseIntPipe) id: number) {
    return this.shopService.getOne(id);
  }

  @Post('products')
  create(@Body() body: { name: string; price: number; category: string; discountPercent?: number }) {
    return this.shopService.create(body);
  }

  @Post('checkout')
  checkout(@Body('items') items: { id: number; quantity: number }[]) {
    return this.shopService.checkout(items);
  }
}
