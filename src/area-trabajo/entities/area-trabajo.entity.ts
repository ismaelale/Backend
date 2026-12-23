import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Usuario } from "../../usuarios/entities/usuario.entity.js";
import type { Relation } from "typeorm";
import { Herramienta } from "../../herramientas/entities/herramienta.entity.js";

@Entity({name: 'areaTrabajo'})
export class AreaTrabajo {

    @PrimaryGeneratedColumn({name: 'codigo'})
    codigo: number;

    @Column({name: 'area_trabajo'})
    area_trabajo: string;

    @OneToMany(() => Usuario, (us) => us.area)
    usuario: Relation<Usuario[]>

    @OneToMany(() => Herramienta, (herr) => herr.herramienta)
    herramienta: Relation<Herramienta[]>

}
