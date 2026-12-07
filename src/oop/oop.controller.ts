import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, Query } from '@nestjs/common';
import { OopService } from './oop.service';

@Controller('oop')
export class OopController {
  constructor(private readonly oopService: OopService) {}

  // 1. Oddiy classlar
  @Get('cars')
  getCars() {
    return this.oopService.getCars();
  }

  @Post('cars')
  createCar(@Body() body: { model: string; year: number; color?: string }) {
    return this.oopService.createCar(body);
  }

  @Put('cars/:id/color')
  changeCarColor(@Param('id', ParseIntPipe) id: number, @Body('color') color: string) {
    return this.oopService.changeCarColor(id, color);
  }

  @Get('students')
  getStudents() {
    return this.oopService.getStudents();
  }

  @Post('students')
  createStudent(@Body() body: { firstName: string; lastName: string; grade: number }) {
    return this.oopService.createStudent(body);
  }

  @Put('students/:id/grade')
  changeStudentGrade(@Param('id', ParseIntPipe) id: number, @Body('grade') grade: number) {
    return this.oopService.changeStudentGrade(id, Number(grade));
  }

  // 2. public / private / protected
  @Get('bank/balance')
  getBalance() {
    return this.oopService.getBalance();
  }

  @Post('bank/deposit')
  deposit(@Body('amount') amount: number) {
    return this.oopService.deposit(Number(amount));
  }

  @Post('bank/withdraw')
  withdraw(@Body('amount') amount: number) {
    return this.oopService.withdraw(Number(amount));
  }

  @Get('user/status')
  getUserStatus() {
    return this.oopService.getUserStatus();
  }

  @Put('user/password')
  changePassword(@Body() body: { oldPassword: string; newPassword: string }) {
    return this.oopService.changePassword(body.oldPassword, body.newPassword);
  }

  // 3. Interface va implements
  @Get('animals')
  getAnimals() {
    return this.oopService.getAnimals();
  }

  @Get('rentals')
  getRentals() {
    return this.oopService.getRentals();
  }

  @Post('rentals/:id/rent')
  rent(@Param('id', ParseIntPipe) id: number, @Body('days') days: number) {
    return this.oopService.rent(id, Number(days));
  }

  @Post('rentals/:id/return')
  returnRental(@Param('id', ParseIntPipe) id: number) {
    return this.oopService.returnRental(id);
  }

  // 4. Abstract classlar
  @Get('calculator')
  calculate(@Query('a') a: string, @Query('b') b: string) {
    return this.oopService.calculate(Number(a), Number(b));
  }

  @Get('shapes')
  getShapes() {
    return this.oopService.getShapes();
  }

  // 5. Static va Singleton
  @Post('counter')
  createCounter() {
    return this.oopService.createCounter();
  }

  @Get('logs')
  getLogs() {
    return this.oopService.getLogs();
  }
}
