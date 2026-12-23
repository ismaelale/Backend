import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import type { Relation } from "typeorm";
import { Prestamo } from "./prestamo.entity.js";

@Entity({name: 'detalle_entrega'})
export class Entrega{

    @PrimaryGeneratedColumn({name: 'codigo'})
    codigo: number;

    @ManyToOne(() => Prestamo, (pres) => pres.entrega)
    @JoinColumn({name: 'prestamoCodigo'})
    prestamo: Relation<Prestamo>

    @Column({name: 'fecha_entrega'})
    fecha_entrega: Date;

    @Column({name: 'entregado'})
    entregado: boolean;

}