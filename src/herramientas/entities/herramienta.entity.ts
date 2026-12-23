import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import type { Relation } from "typeorm";
import { EstadoHerramienta } from "../../estado-herramienta/entities/estado-herramienta.entity.js";
import { AreaTrabajo } from "../../area-trabajo/entities/area-trabajo.entity.js";
import { CategoriaHerramienta } from "../../categoria-herramienta/entities/categoria-herramienta.entity.js";
import { Prestamo } from "../../prestamos/entities/prestamo.entity.js";

@Entity({name: 'herramienta'})
export class Herramienta {

    @PrimaryGeneratedColumn({name: 'codigo'})
    codigo: number;

    @Column({name: 'herramienta'})
    herramienta: string;

    @Column({name: 'descripcion'})
    descripcion: string;

    @Column({name: 'disponibilidad'})
    disponibilidad: boolean;

    @ManyToOne(() => EstadoHerramienta, (us) => us.herramienta)
    @JoinColumn({name: 'estado_codigo'})
    estado: Relation<EstadoHerramienta>;

    @ManyToOne(() => AreaTrabajo, (area) => area.herramienta)
    @JoinColumn({name: 'area_propietario'})
    area: Relation<AreaTrabajo>;

    @ManyToOne(() => CategoriaHerramienta, (cat) => cat.herramienta)
    @JoinColumn({name: 'categoria_codigo'})
    categoria: Relation<CategoriaHerramienta>

    @OneToMany(() => Prestamo, (pre) => pre.herramienta)
    prestamo: Relation<Prestamo[]>


}
