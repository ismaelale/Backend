import { IsBoolean, IsDate, IsNumber } from "class-validator";
import { Prestamo } from "../entities/prestamo.entity.js";

export class CreateDetalleEntrega{

    @IsNumber()
    codigo: number;

    prestamo: Prestamo;

    @IsDate()
    fecha_entrega: Date;

    @IsBoolean()
    entregado: boolean;

}