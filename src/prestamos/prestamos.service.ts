import { ConflictException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreatePrestamoDto } from './dto/create-prestamo.dto.js';
import { UpdatePrestamoDto } from './dto/update-prestamo.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { VistaPrestamoEntity } from './entities/vista-prestamo.entity.js';
import { QueryFailedError, Repository } from 'typeorm';
import { Prestamo } from './entities/prestamo.entity.js';
import { Herramienta } from '../herramientas/entities/herramienta.entity.js';
import { CreateDetalleEntrega } from './dto/create-detalle-entrega.dto.js';
import { Entrega } from './entities/entrega.entity.js';
import { throwError } from 'rxjs';

@Injectable()
export class PrestamosService {

  constructor(
    @InjectRepository(VistaPrestamoEntity) private readonly vistaEnti: Repository<VistaPrestamoEntity>,
    @InjectRepository(Prestamo) private readonly presEnti: Repository<Prestamo>,
    @InjectRepository(Herramienta) private readonly herr: Repository<Herramienta>,
    @InjectRepository(Entrega) private readonly entrega: Repository<Entrega>,
  ){}

  async createPrestamo(createPrestamoDto: CreatePrestamoDto) {

    try{

      const herrr = await this.herr.findOne({
        where: {codigo: createPrestamoDto.herramienta.codigo},
      })

      if(!herrr){
        throw new ConflictException('HERRAMIENTA NO EXISTE')
      };

      if(!herrr.disponibilidad){
        throw new ConflictException('YA NO ESTA DISPONIBLE');
      }

      const creacionPrestamo = await this.presEnti.create({
        fecha_prestamo: createPrestamoDto.fecha_prestamo,
        herramienta: {
          codigo: createPrestamoDto.herramienta.codigo
        },
        usuario: {
          codigo: createPrestamoDto.usuario.codigo
        },
        fecha_devolucion: createPrestamoDto.fecha_devolucion,
      });

      return await this.presEnti.save(creacionPrestamo)

    }catch(error){
      if(error instanceof ConflictException){
        throw error;
      }
      //ESTE CAPTURA EL MENSAJE QUE ENVIA EL TRIGGER DE MYSQL 
      if(error instanceof QueryFailedError){
        const dberror = error.driverError as { code?: string; sqlMessage?: string; errno?: number};
        //EL 1644 ES EL CODIGO QUE CAPTURA EL ERROR 4500 DE MYSQL 
        if(dberror.errno === 1644 || dberror.code === 'ER_SIGNAL_EXCEPTION'){
          throw new ConflictException(dberror.sqlMessage)
        }
      }
    }
    
  }

  async entregaPrestamo(entregadto: CreateDetalleEntrega){

    try{

      const existePrestamo = await this.presEnti.findOne({
        where: {codigo: entregadto.prestamo.codigo}
      });

      if(!existePrestamo){
        throw new ConflictException('Error, no existe el codigo del prestamo')
      };

      const creacionEntregaPrestamo = await this.entrega.create({
        prestamo: {
          codigo: entregadto.prestamo.codigo
        },
        fecha_entrega: entregadto.fecha_entrega,
        entregado: entregadto.entregado
      });

      return await this.entrega.save(creacionEntregaPrestamo);

    }catch(error){
      if(error instanceof QueryFailedError){
        const dbError = error.driverError as {code?: string; sqlmessage?: string; error?: number};

        if(dbError.error === 1644 || dbError.code === 'ER_SIGNAL_EXCEPTION'){
          throw new ConflictException(dbError.sqlmessage)
        }
      }
      throw new InternalServerErrorException('Error: ' + error)
    }


  }

  async findAllVista() {
    try{

      const vistas = await this.vistaEnti.find();

      if(vistas.length === 0){
        throw new ConflictException('No visible');
      }

      return await vistas;

    }catch(error){
      if(error instanceof ConflictException){
        throw error;
      }
      throw new InternalServerErrorException('Error: ' + error)
    }
  }

  findOne(id: number) {
    return `This action returns a #${id} prestamo`;
  }

  update(id: number, updatePrestamoDto: UpdatePrestamoDto) {
    return `This action updates a #${id} prestamo`;
  }

  remove(id: number) {
    return `This action removes a #${id} prestamo`;
  }
}
