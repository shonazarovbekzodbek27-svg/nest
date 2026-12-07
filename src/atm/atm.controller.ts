import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { AtmService } from './atm.service';

@Controller('atm')
export class AtmController {
  constructor(private readonly atmService: AtmService) {}

  // --- Admin ---
  @Get('admin/accounts')
  getAll() {
    return this.atmService.getAll();
  }

  @Post('admin/accounts')
  create(@Body() body: { holderName: string; initialBalance?: number }) {
    return this.atmService.create(body.holderName, Number(body.initialBalance ?? 0));
  }

  @Delete('admin/accounts/:accountNumber')
  adminClose(@Param('accountNumber') accountNumber: string) {
    return this.atmService.adminClose(accountNumber);
  }

  // --- Mijoz ---
  @Get(':accountNumber/balance')
  checkBalance(@Param('accountNumber') accountNumber: string) {
    return this.atmService.checkBalance(accountNumber);
  }

  @Post(':accountNumber/deposit')
  deposit(@Param('accountNumber') accountNumber: string, @Body('amount') amount: number) {
    return this.atmService.deposit(accountNumber, Number(amount));
  }

  @Post(':accountNumber/withdraw')
  withdraw(@Param('accountNumber') accountNumber: string, @Body('amount') amount: number) {
    return this.atmService.withdraw(accountNumber, Number(amount));
  }

  @Delete(':accountNumber')
  closeOwn(@Param('accountNumber') accountNumber: string) {
    return this.atmService.closeOwn(accountNumber);
  }
}
