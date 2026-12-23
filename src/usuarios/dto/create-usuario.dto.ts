import { IsNumber, IsString } from "class-validator";
import { Role } from "../../roles/entities/role.entity.js";
import { AreaTrabajo } from "../../area-trabajo/entities/area-trabajo.entity.js";

export class CreateUsuarioDto {

    @IsNumber()
    codigo: number;

    @IsString()
    nombre: string;

    @IsString()
    usuario: string;

    @IsString()
    contra: string;

    @IsNumber()
    rol: Role;
    @IsNumber()
    area: AreaTrabajo;


}
