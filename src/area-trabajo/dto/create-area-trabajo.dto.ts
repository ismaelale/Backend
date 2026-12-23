import { IsNumber, IsString } from "class-validator";

export class CreateAreaTrabajoDto {

    @IsNumber()
    codigo: number;

    @IsString()
    area_trabajo: string;

}
