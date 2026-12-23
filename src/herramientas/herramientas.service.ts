import { ConflictException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateHerramientaDto } from './dto/create-herramienta.dto.js';
import { UpdateHerramientaDto } from './dto/update-herramienta.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Herramienta } from './entities/herramienta.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class HerramientasService {
  
  constructor(
    @InjectRepository(Herramienta) private readonly herr: Repository<Herramienta>
  ){}
  
  create(createHerramientaDto: CreateHerramientaDto) {
    return 'This action adds a new herramienta';
  }

  async findAll() {
      try{
  
        const herramientas = await this.herr.find();
  
        if(herramientas.length === 0){
          throw new ConflictException('No visible');
        }
  
        return await herramientas;
  
      }catch(error){
        if(error instanceof ConflictException){
          throw error;
        }
        throw new InternalServerErrorException('Error: ' + error)
      }
    }

  findOne(id: number) {
    return `This action returns a #${id} herramienta`;
  }

  update(id: number, updateHerramientaDto: UpdateHerramientaDto) {
    return `This action updates a #${id} herramienta`;
  }

  remove(id: number) {
    return `This action removes a #${id} herramienta`;
  }
}
