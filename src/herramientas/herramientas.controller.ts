import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { HerramientasService } from './herramientas.service.js';
import { CreateHerramientaDto } from './dto/create-herramienta.dto.js';
import { UpdateHerramientaDto } from './dto/update-herramienta.dto.js';

@Controller('api/herramientas')
export class HerramientasController {
  constructor(private readonly herramientasService: HerramientasService) {}

  @Post()
  create(@Body() createHerramientaDto: CreateHerramientaDto) {
    return this.herramientasService.create(createHerramientaDto);
  }

  @Get()
  async findAll() {
    return await this.herramientasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.herramientasService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateHerramientaDto: UpdateHerramientaDto) {
    return this.herramientasService.update(+id, updateHerramientaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.herramientasService.remove(+id);
  }
}
