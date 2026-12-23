import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import type { Relation } from "typeorm";
import { Herramienta } from "../../herramientas/entities/herramienta.entity.js";
import { Usuario } from "../../usuarios/entities/usuario.entity.js";
import { Entrega } from "./entrega.entity.js";

@Entity({name: 'prestamo'})
export class Prestamo {

    @PrimaryGeneratedColumn({name: 'codigo'})
    codigo: number;

    @Column({name: 'fecha_prestamo'})
    fecha_prestamo: Date;

    @ManyToOne(() => Herramienta, (herr) => herr.prestamo)
    @JoinColumn({name: 'herramienta_codigo'})
    herramienta: Relation<Herramienta>

    @ManyToOne(() => Usuario, (us) => us.prestamo)
    @JoinColumn({name: 'usuario_codigo'})
    usuario: Relation<Usuario>

    @Column({name: 'fecha_devolucion'})
    fecha_devolucion: Date;

    @OneToMany(() => Entrega, (en) => en.prestamo)
    entrega: Relation<Entrega[]>

}
