import { Module } from '@nestjs/common';
import { CategoriaHerramientaService } from './categoria-herramienta.service.js';
import { CategoriaHerramientaController } from './categoria-herramienta.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Herramienta } from '../herramientas/entities/herramienta.entity.js';
import { CategoriaHerramienta } from './entities/categoria-herramienta.entity.js';
import { ViewHerramientaEntity } from './entities/view-herramienta.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Herramienta, CategoriaHerramienta, ViewHerramientaEntity])],
  controllers: [CategoriaHerramientaController],
  providers: [CategoriaHerramientaService],
})
export class CategoriaHerramientaModule {}
