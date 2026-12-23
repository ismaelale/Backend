import { Injectable } from '@nestjs/common';
import { CreateAreaTrabajoDto } from './dto/create-area-trabajo.dto.js';
import { UpdateAreaTrabajoDto } from './dto/update-area-trabajo.dto.js';

@Injectable()
export class AreaTrabajoService {
  create(createAreaTrabajoDto: CreateAreaTrabajoDto) {
    return 'This action adds a new areaTrabajo';
  }

  findAll() {
    return `This action returns all areaTrabajo`;
  }

  findOne(id: number) {
    return `This action returns a #${id} areaTrabajo`;
  }

  update(id: number, updateAreaTrabajoDto: UpdateAreaTrabajoDto) {
    return `This action updates a #${id} areaTrabajo`;
  }

  remove(id: number) {
    return `This action removes a #${id} areaTrabajo`;
  }
}
