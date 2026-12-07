import { Module } from '@nestjs/common';
import { OopController } from './oop.controller';
import { OopService } from './oop.service';

@Module({
  controllers: [OopController],
  providers: [OopService],
})
export class OopModule {}
