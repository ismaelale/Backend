import { Module } from '@nestjs/common';
import { ReportsService } from './reports.service.js';
import { ReportsController } from './reports.controller.js';
import { PrinterModule } from '../printer/printer.module.js';
import { PrestamosModule } from '../prestamos/prestamos.module.js';
import { VistaPrestamoEntity } from '../prestamos/entities/vista-prestamo.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [PrinterModule, PrestamosModule, TypeOrmModule.forFeature([VistaPrestamoEntity])],
  controllers: [ReportsController],
  providers: [ReportsService],
})
export class ReportsModule {}
