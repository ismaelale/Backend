import { PrimaryGeneratedColumn, ViewColumn, ViewEntity } from "typeorm";

@ViewEntity({name: 'vista_prestamos'})
export class VistaPrestamoEntity{

    @PrimaryGeneratedColumn()
    codigo: number;

    @ViewColumn()
    herramienta: string;

    @ViewColumn()
    nombre: string;

    @ViewColumn()
    FechaPrestamo: Date;

    @ViewColumn()
    FechaDevolucion: Date;

    @ViewColumn()
    Disponibilidad: string;

    @ViewColumn()
    Entregado: string;

}