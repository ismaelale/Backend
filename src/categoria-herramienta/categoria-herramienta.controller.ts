import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CategoriaHerramientaService } from './categoria-herramienta.service.js';
import { CreateCategoriaHerramientaDto } from './dto/create-categoria-herramienta.dto.js';
import { UpdateCategoriaHerramientaDto } from './dto/update-categoria-herramienta.dto.js';

@Controller('api/herramientas')
export class CategoriaHerramientaController {
  constructor(private readonly categoriaHerramientaService: CategoriaHerramientaService) {}

  @Post()
  create(@Body() createCategoriaHerramientaDto: CreateCategoriaHerramientaDto) {
    return this.categoriaHerramientaService.create(createCategoriaHerramientaDto);
  }

  @Get()
  async findAll() {
    return await this.categoriaHerramientaService.findAll();
  }

  @Get('vista')
  async VistaCatalogoHerramienta(){
    return await this.categoriaHerramientaService.VistaHerramientaCatalogo();
  }


  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCategoriaHerramientaDto: UpdateCategoriaHerramientaDto) {
    return this.categoriaHerramientaService.update(+id, updateCategoriaHerramientaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.categoriaHerramientaService.remove(+id);
  }
}
