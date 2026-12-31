import { ConflictException, Injectable, InternalServerErrorException, UnauthorizedException } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto.js';
import { UpdateUsuarioDto } from './dto/update-usuario.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Usuario } from './entities/usuario.entity.js';
import { Repository } from 'typeorm';
import bcrypt from 'bcrypt';

@Injectable()
export class UsuariosService {

  constructor(
    @InjectRepository(Usuario) private readonly us: Repository<Usuario>
  ){}

  async create(createUsuarioDto: CreateUsuarioDto) {
    
    try{

      const usuarioExistente = await this.us.findOne({
        where: {usuario: createUsuarioDto.usuario}
      });

      if(usuarioExistente){
        throw new ConflictException('Usuario ya existente');
      }

      const contraseñaEncriptada = bcrypt.hashSync(createUsuarioDto.contra, 10);

      const nuevoUsuario = await this.us.create({
        nombre: createUsuarioDto.nombre,
        usuario: createUsuarioDto.usuario,
        contra: contraseñaEncriptada,
        rol: {
          codigo: createUsuarioDto.rol.codigo
        },
        area: {
          codigo: createUsuarioDto.area.codigo
        }
      });

      return await this.us.save(nuevoUsuario);

    }catch(error){
      if(error instanceof ConflictException){
        throw error;
      }
      throw new InternalServerErrorException('Error: ' + error)
    }

  }

  async login(usuario: string, contraseña: string){

    const usuarioExistente = await this.us.findOne({
      where: {usuario},
    });

    if(!usuarioExistente){
      throw new UnauthorizedException('Credenciales Incorrecta');
    }

    const passwordValida = await bcrypt.compare(contraseña, usuarioExistente.contra);
    if(!passwordValida){
      throw new UnauthorizedException('Credenciales Incorrecta');
    }

    return {
  mensaje: 'Mensaje Exitoso',
  usuario: {
    codigo: usuarioExistente.codigo,
    usuario: usuarioExistente.usuario,
  },
};

  }

  async findAll() {
    try{
      const list = await this.us.find();
      if(list.length===0){
        throw new ConflictException('Error')
      }
      return await list;
    
    }catch(error){
      if(error instanceof ConflictException){
        throw error;
      }
      throw new InternalServerErrorException('Error: ' + error)
    }
  }

  findOne(id: number) {
    return `This action returns a #${id} usuario`;
  }

  update(id: number, updateUsuarioDto: UpdateUsuarioDto) {
    return `This action updates a #${id} usuario`;
  }

  remove(id: number) {
    return `This action removes a #${id} usuario`;
  }
}
