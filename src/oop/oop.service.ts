import { Injectable, NotFoundException } from '@nestjs/common';
import { Car } from './classes/car';
import { Student } from './classes/student';
import { BankAccount } from './classes/bank-account';
import { UserAccount } from './classes/user-account';
import { Animal, Cat, Dog } from './classes/animal';
import { CarRental, HouseRental, RentalItem } from './classes/rental';
import { SimpleCalculator } from './classes/calculator';
import { Circle, Rectangle, Shape } from './classes/shape';
import { Counter } from './classes/counter';
import { Logger } from './classes/logger';

@Injectable()
export class OopService {
  private logger = Logger.getInstance();

  private cars: Car[] = [new Car('Malibu', 2022, 'qora'), new Car('Cobalt', 2020, 'oq')];
  private students: Student[] = [new Student('Ali', 'Valiyev', 9)];
  private bankAccount = new BankAccount('Ali', 100000);
  private userAccount = new UserAccount('ali', 'secret123');
  private animals: Animal[] = [new Dog('Rex', 3), new Cat('Mosh', 2)];
  private rentals: RentalItem[] = [
    new CarRental(1, 'Gentra', 300000),
    new HouseRental(2, 'Chilonzordagi uy', 500000),
  ];
  private calculator = new SimpleCalculator();

  // ===== 1. Oddiy classlar =====
  getCars() {
    return this.cars.map((car, id) => ({ id, ...car, info: car.displayInfo() }));
  }

  createCar(body: { model: string; year: number; color?: string }) {
    const car = new Car(body.model, Number(body.year), body.color);
    this.cars.push(car);
    this.logger.log(`Yangi mashina: ${car.displayInfo()}`);
    return car.displayInfo();
  }

  changeCarColor(id: number, color: string) {
    const car = this.findOrFail(this.cars, id, 'Mashina');
    car.changeColor(color);
    this.logger.log(`Mashina #${id} rangi ${color} ga o'zgardi`);
    return car.displayInfo();
  }

  getStudents() {
    return this.students.map((s, id) => ({ id, fullName: s.getFullName(), grade: s.grade }));
  }

  createStudent(body: { firstName: string; lastName: string; grade: number }) {
    const student = new Student(body.firstName, body.lastName, Number(body.grade));
    this.students.push(student);
    return { fullName: student.getFullName(), grade: student.grade };
  }

  changeStudentGrade(id: number, grade: number) {
    const student = this.findOrFail(this.students, id, "O'quvchi");
    student.changeGrade(grade);
    return { fullName: student.getFullName(), grade: student.grade };
  }

  // ===== 2. public / private / protected =====
  deposit(amount: number) {
    return this.bankAccount.deposit(amount);
  }

  withdraw(amount: number) {
    return this.bankAccount.withdraw(amount);
  }

  getBalance() {
    // bankAccount.balance — private, shuning uchun getBalance() orqali olamiz
    return { owner: this.bankAccount.owner, balance: this.bankAccount.getBalance() };
  }

  changePassword(oldPassword: string, newPassword: string) {
    return this.userAccount.changePassword(oldPassword, newPassword);
  }

  getUserStatus() {
    return { username: this.userAccount.username, status: this.userAccount.getStatus() };
  }

  // ===== 3. Interface va implements =====
  getAnimals() {
    return this.animals.map((a) => a.speak());
  }

  getRentals() {
    return this.rentals.map(({ id, name, pricePerDay }) => ({ id, name, pricePerDay }));
  }

  rent(id: number, days: number) {
    return this.findRental(id).rentItem(days);
  }

  returnRental(id: number) {
    return this.findRental(id).returnItem();
  }

  // ===== 4. Abstract classlar =====
  calculate(a: number, b: number) {
    return {
      add: this.calculator.add(a, b),
      subtract: this.calculator.subtract(a, b),
      multiply: this.calculator.multiply(a, b),
    };
  }

  getShapes() {
    const shapes: Shape[] = [new Circle(5), new Rectangle(4, 6)];
    return shapes.map((s) => s.describe());
  }

  // ===== 5. Static va Singleton =====
  createCounter() {
    new Counter();
    return { count: Counter.count };
  }

  getLogs() {
    const sameInstance = Logger.getInstance() === this.logger;
    return { sameInstance, logs: this.logger.getLogs() };
  }

  // ===== yordamchi =====
  private findOrFail<T>(list: T[], id: number, label: string): T {
    const item = list[id];
    if (!item) throw new NotFoundException(`${label} #${id} topilmadi`);
    return item;
  }

  private findRental(id: number): RentalItem {
    const item = this.rentals.find((r) => r.id === id);
    if (!item) throw new NotFoundException(`Ijara obyekti #${id} topilmadi`);
    return item;
  }
}
