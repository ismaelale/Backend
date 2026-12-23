import { Injectable } from '@nestjs/common';
import { CreateEstadoHerramientaDto } from './dto/create-estado-herramienta.dto.js';
import { UpdateEstadoHerramientaDto } from './dto/update-estado-herramienta.dto.js';

@Injectable()
export class EstadoHerramientaService {
  create(createEstadoHerramientaDto: CreateEstadoHerramientaDto) {
    return 'This action adds a new estadoHerramienta';
  }

  findAll() {
    return `This action returns all estadoHerramienta`;
  }

  findOne(id: number) {
    return `This action returns a #${id} estadoHerramienta`;
  }

  update(id: number, updateEstadoHerramientaDto: UpdateEstadoHerramientaDto) {
    return `This action updates a #${id} estadoHerramienta`;
  }

  remove(id: number) {
    return `This action removes a #${id} estadoHerramienta`;
  }
}
