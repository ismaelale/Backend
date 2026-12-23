import { Module } from '@nestjs/common';
import { UsuariosService } from './usuarios.service.js';
import { UsuariosController } from './usuarios.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Usuario } from './entities/usuario.entity.js';
import { Role } from '../roles/entities/role.entity.js';
import { AreaTrabajo } from '../area-trabajo/entities/area-trabajo.entity.js';
import { Prestamo } from '../prestamos/entities/prestamo.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Usuario, Role, AreaTrabajo, Prestamo])],
  controllers: [UsuariosController],
  providers: [UsuariosService],
})
export class UsuariosModule {}
