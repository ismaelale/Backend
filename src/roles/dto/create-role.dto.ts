import { IsNumber, IsString } from "class-validator";

export class CreateRoleDto {

    @IsNumber()
    codigo: number;

    @IsString()
    rol: string;

}
