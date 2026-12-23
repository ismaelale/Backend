import { ConflictException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateCategoriaHerramientaDto } from './dto/create-categoria-herramienta.dto.js';
import { UpdateCategoriaHerramientaDto } from './dto/update-categoria-herramienta.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { CategoriaHerramienta } from './entities/categoria-herramienta.entity.js';
import { Repository } from 'typeorm';
import { ViewHerramientaEntity } from './entities/view-herramienta.entity.js';

@Injectable()
export class CategoriaHerramientaService {

  constructor(
    @InjectRepository(CategoriaHerramienta) private readonly cate: Repository<CategoriaHerramienta>,
    @InjectRepository(ViewHerramientaEntity) private readonly viewH: Repository<ViewHerramientaEntity>
  ){}

  create(createCategoriaHerramientaDto: CreateCategoriaHerramientaDto) {
    return 'This action adds a new categoriaHerramienta';
  }

  async findAll() {
    try{

      const list = await this.cate.find();

      if(list.length === 0){
        throw new ConflictException('Error')
      }

      return await list;

    }catch(error){
      if(error instanceof ConflictException){
        throw error;
      }
      throw new ConflictException('Conflico: ' + error);
    }
  }

  async VistaHerramientaCatalogo() {
    
    try{
      const list = await this.viewH.find()

      if(list.length === 0){
        throw new ConflictException('CATALOGO VACIO');
      }

      return await list;

    }catch(error){
      if(error instanceof ConflictException){
        throw error;
      }
      throw new InternalServerErrorException('Error: ' + error)
    }

  }

  update(id: number, updateCategoriaHerramientaDto: UpdateCategoriaHerramientaDto) {
    return `This action updates a #${id} categoriaHerramienta`;
  }

  remove(id: number) {
    return `This action removes a #${id} categoriaHerramienta`;
  }
}
