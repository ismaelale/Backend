import { Column, Entity, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import type { Relation } from "typeorm"; 
import { Herramienta } from "../../herramientas/entities/herramienta.entity.js";

@Entity({name: 'categoria_herramienta'})
export class CategoriaHerramienta {

    @PrimaryGeneratedColumn({name: 'codigo'})
    codigo: number;

    @Column({name: 'categorias'})
    categorias: string;

    @OneToMany(() => Herramienta, (herr) => herr.categoria)
    herramienta: Relation<Herramienta[]>

}
