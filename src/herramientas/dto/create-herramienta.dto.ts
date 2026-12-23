import { IsBoolean, IsNumber, IsString } from "class-validator";
import { CategoriaHerramienta } from "../../categoria-herramienta/entities/categoria-herramienta.entity.js";
import { EstadoHerramienta } from "../../estado-herramienta/entities/estado-herramienta.entity.js";
import { AreaTrabajo } from "../../area-trabajo/entities/area-trabajo.entity.js";

export class CreateHerramientaDto {

    @IsNumber()
    codigo: number;

    @IsString()
    herramienta: string;

    @IsString()
    descripcion: string;

    @IsBoolean()
    disponibilidad: boolean

    @IsNumber()
    categoria_codigo: CategoriaHerramienta;

    @IsNumber()
    estado: EstadoHerramienta;

    @IsNumber()
    area: AreaTrabajo;

}
