import { Module } from '@nestjs/common';
import { AreaTrabajoService } from './area-trabajo.service.js';
import { AreaTrabajoController } from './area-trabajo.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Usuario } from '../usuarios/entities/usuario.entity.js';
import { AreaTrabajo } from './entities/area-trabajo.entity.js';
import { Herramienta } from '../herramientas/entities/herramienta.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Usuario, AreaTrabajo, Herramienta])],
  controllers: [AreaTrabajoController],
  providers: [AreaTrabajoService],
})
export class AreaTrabajoModule {}
