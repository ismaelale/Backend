import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { EstadoHerramientaService } from './estado-herramienta.service.js';
import { CreateEstadoHerramientaDto } from './dto/create-estado-herramienta.dto.js';
import { UpdateEstadoHerramientaDto } from './dto/update-estado-herramienta.dto.js';

@Controller('estado-herramienta')
export class EstadoHerramientaController {
  constructor(private readonly estadoHerramientaService: EstadoHerramientaService) {}

  @Post()
  create(@Body() createEstadoHerramientaDto: CreateEstadoHerramientaDto) {
    return this.estadoHerramientaService.create(createEstadoHerramientaDto);
  }

  @Get()
  findAll() {
    return this.estadoHerramientaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.estadoHerramientaService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateEstadoHerramientaDto: UpdateEstadoHerramientaDto) {
    return this.estadoHerramientaService.update(+id, updateEstadoHerramientaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.estadoHerramientaService.remove(+id);
  }
}
