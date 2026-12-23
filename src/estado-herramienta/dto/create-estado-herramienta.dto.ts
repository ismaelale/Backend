import { IsNumber, IsString } from "class-validator";

export class CreateEstadoHerramientaDto {

    @IsNumber()
    codigo: number;

    @IsString()
    estado_herramienta: string;

    

}
