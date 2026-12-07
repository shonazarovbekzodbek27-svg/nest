import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello() {
    return {
      message: 'Uyga vazifa: NestJS + TypeScript OOP',
      modules: {
        '1-topshiriq (OOP)': '/oop/...',
        ATM: '/atm/...',
        "Online do'kon": '/shop/...',
        "O'yin": '/game/battle',
      },
    };
  }
}
