import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import type { Relation } from "typeorm";
import { Herramienta } from "../../herramientas/entities/herramienta.entity.js";

@Entity({name: 'estado'})
export class EstadoHerramienta {

    @PrimaryGeneratedColumn({name: 'codigo'})
    codigo: number;

    @Column({name: 'estado_herramienta'})
    estado_herramienta: string;

    @OneToOne(() => Herramienta, (he) => he.estado)
    herramienta: Relation<Herramienta[]>

    

}
