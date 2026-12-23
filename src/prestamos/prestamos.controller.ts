import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PrestamosService } from './prestamos.service.js';
import { CreatePrestamoDto } from './dto/create-prestamo.dto.js';
import { UpdatePrestamoDto } from './dto/update-prestamo.dto.js';
import { CreateDetalleEntrega } from './dto/create-detalle-entrega.dto.js';

@Controller('api/prestamos')
export class PrestamosController {
  constructor(private readonly prestamosService: PrestamosService) {}

  @Post('agg')
  async create(@Body() createPrestamoDto: CreatePrestamoDto) {
    return await this.prestamosService.createPrestamo(createPrestamoDto);
  }

  @Post('agg/entrega')
  async createEntrega(@Body() entregaPrestamo: CreateDetalleEntrega){
    return await this.prestamosService.entregaPrestamo(entregaPrestamo);
  }

  @Get('vista')
  async findAllVista() {
    return this.prestamosService.findAllVista();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.prestamosService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePrestamoDto: UpdatePrestamoDto) {
    return this.prestamosService.update(+id, updatePrestamoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.prestamosService.remove(+id);
  }
}
