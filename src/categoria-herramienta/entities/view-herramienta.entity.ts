import { PrimaryGeneratedColumn, ViewColumn, ViewEntity } from "typeorm";

@ViewEntity({name: 'view_catalogo_herramienta'})
export class ViewHerramientaEntity{

    @PrimaryGeneratedColumn()
    codigo: number;

    @ViewColumn()
    herramienta: string;

    @ViewColumn()
    categorias: string;

    @ViewColumn()
    area_trabajo: string;

    @ViewColumn()
    descripcion: string;

    @ViewColumn()
    estado_herramienta: string;

    @ViewColumn()
    Disponibilidad: string;

}