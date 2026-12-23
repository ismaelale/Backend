import { IsDate, IsNumber } from "class-validator";
import { Herramienta } from "../../herramientas/entities/herramienta.entity.js";
import { Usuario } from "../../usuarios/entities/usuario.entity.js";

export class CreatePrestamoDto {

    @IsNumber()
    codigo: number; 

    @IsDate()
    fecha_prestamo: Date

    herramienta: Herramienta;

    usuario: Usuario;

    @IsDate()
    fecha_devolucion: Date

}
