import { IsNumber, IsString } from "class-validator";

export class CreateCategoriaHerramientaDto {

    @IsNumber()
    codigo: number;

    @IsString()
    categorias: string;
}
