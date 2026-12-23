import { Module } from '@nestjs/common';
import { PrestamosService } from './prestamos.service.js';
import { PrestamosController } from './prestamos.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Prestamo } from './entities/prestamo.entity.js';
import { VistaPrestamoEntity } from './entities/vista-prestamo.entity.js';
import { Herramienta } from '../herramientas/entities/herramienta.entity.js';
import { Usuario } from '../usuarios/entities/usuario.entity.js';
import { Entrega } from './entities/entrega.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Prestamo, VistaPrestamoEntity, Herramienta, Usuario, Entrega])],
  controllers: [PrestamosController],
  providers: [PrestamosService],
})
export class PrestamosModule {}
