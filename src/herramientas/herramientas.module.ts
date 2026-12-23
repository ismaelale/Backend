import { Module } from '@nestjs/common';
import { HerramientasService } from './herramientas.service.js';
import { HerramientasController } from './herramientas.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Herramienta } from './entities/herramienta.entity.js';
import { CategoriaHerramienta } from '../categoria-herramienta/entities/categoria-herramienta.entity.js';
import { AreaTrabajo } from '../area-trabajo/entities/area-trabajo.entity.js';
import { EstadoHerramienta } from '../estado-herramienta/entities/estado-herramienta.entity.js';
import { Prestamo } from '../prestamos/entities/prestamo.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Herramienta, CategoriaHerramienta, AreaTrabajo, EstadoHerramienta, Prestamo])],
  controllers: [HerramientasController],
  providers: [HerramientasService],
})
export class HerramientasModule {}
