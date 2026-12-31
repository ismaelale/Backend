import { Module } from '@nestjs/common';
import { PrinterService } from './printer.service.js';

@Module({
  providers: [PrinterService],
  exports: [PrinterService]
})
export class PrinterModule {}
