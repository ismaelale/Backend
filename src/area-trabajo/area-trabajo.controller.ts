import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AreaTrabajoService } from './area-trabajo.service.js';
import { CreateAreaTrabajoDto } from './dto/create-area-trabajo.dto.js';
import { UpdateAreaTrabajoDto } from './dto/update-area-trabajo.dto.js';

@Controller('api/area-trabajo')
export class AreaTrabajoController {
  constructor(private readonly areaTrabajoService: AreaTrabajoService) {}

  @Post()
  create(@Body() createAreaTrabajoDto: CreateAreaTrabajoDto) {
    return this.areaTrabajoService.create(createAreaTrabajoDto);
  }

  @Get()
  async findAll() {
    return await this.areaTrabajoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.areaTrabajoService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAreaTrabajoDto: UpdateAreaTrabajoDto) {
    return this.areaTrabajoService.update(+id, updateAreaTrabajoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.areaTrabajoService.remove(+id);
  }
}
