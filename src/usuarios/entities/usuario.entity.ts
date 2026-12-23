import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import type { Relation } from "typeorm";
import { Role } from "../../roles/entities/role.entity.js";
import { AreaTrabajo } from "../../area-trabajo/entities/area-trabajo.entity.js";
import { Prestamo } from "../../prestamos/entities/prestamo.entity.js";

@Entity({name: 'usuarios'})
export class Usuario {


    @PrimaryGeneratedColumn({name: 'codigo'})
    codigo: number;

    @Column({name: 'nombre'})
    nombre: string;

    @Column({name: 'usuario'})
    usuario: string;

    @Column({name: 'contra'})
    contra: string;

    @ManyToOne(() => Role, (rol) => rol.usuario)
    @JoinColumn({name: 'codigo_rol'})
    rol: Relation<Role>

    @ManyToOne(() => AreaTrabajo, (area) => area.usuario)
    @JoinColumn({name: 'codigo_area_trabajo'})
    area: Relation<AreaTrabajo>

    @OneToMany(() => Prestamo, (pre) => pre.usuario)
    prestamo: Relation<Prestamo[]>;

}
