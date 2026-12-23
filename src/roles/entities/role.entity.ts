import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import type { Relation } from "typeorm";
import { Usuario } from "../../usuarios/entities/usuario.entity.js";

@Entity({name: 'rol'})
export class Role {

    @PrimaryGeneratedColumn({name: 'codigo'})
    codigo: number;

    @Column({name: 'rol'})
    rol: string;

    @OneToMany(() => Usuario, (us) => us.rol)
    usuario: Relation<Usuario[]>

}
