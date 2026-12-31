import { ConflictException, Injectable } from '@nestjs/common';
import { CreateAreaTrabajoDto } from './dto/create-area-trabajo.dto.js';
import { UpdateAreaTrabajoDto } from './dto/update-area-trabajo.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { AreaTrabajo } from './entities/area-trabajo.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class AreaTrabajoService {

  constructor(@InjectRepository(AreaTrabajo) private readonly area: Repository<AreaTrabajo>)
  {}

  create(createAreaTrabajoDto: CreateAreaTrabajoDto) {
    return 'This action adds a new areaTrabajo';
  }

  async findAll() {
      
      try{
        const busqueda = await this.area.find();
        if(!busqueda){
          throw new ConflictException('Error');
        }
        return await busqueda;
      }catch(error){
        throw new ConflictException(error)
      }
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
