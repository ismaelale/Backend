import { IsDate, IsNumber, IsString } from "class-validator";

export class VistaPrestamo {

    @IsNumber()
    codigo: number;
    @IsString()
    herramienta: string;
    @IsString()
    nombre: string;
    @IsDate()
    FechaPrestamo: Date;
    @IsDate()
    FechaDevolucion: Date;
    @IsString()
    Disponibilidad: string;
    @IsString()
    Entregado: string;

}