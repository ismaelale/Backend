import { Module } from '@nestjs/common';
import { EstadoHerramientaService } from './estado-herramienta.service.js';
import { EstadoHerramientaController } from './estado-herramienta.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Herramienta } from '../herramientas/entities/herramienta.entity.js';
import { EstadoHerramienta } from './entities/estado-herramienta.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Herramienta, EstadoHerramienta])],
  controllers: [EstadoHerramientaController],
  providers: [EstadoHerramientaService],
})
export class EstadoHerramientaModule {}
