import { Injectable } from '@nestjs/common';
import type { TDocumentDefinitions } from 'pdfmake/interfaces.js';
import { PrinterService } from '../printer/printer.service.js';
import { VistaPrestamoEntity } from '../prestamos/entities/vista-prestamo.entity.js';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class ReportsService {
  constructor(
    private readonly printerService: PrinterService,
    @InjectRepository(VistaPrestamoEntity)
    private readonly vistaEnti: Repository<VistaPrestamoEntity>,
  ) {}

  async generateDoc(): Promise<Buffer> {
    const vista = await this.vistaEnti.find();

    // 1. Retornar un arreglo [] con 5 elementos (uno por columna) convertidos a string
    const filas = vista.map((item) => [
      String(item.codigo ?? 'N/A'),
      item.herramienta ?? 'Sin Descripción',
      item.nombre ?? 'Sin Usuario',
      item.FechaPrestamo ? new Date(item.FechaPrestamo).toLocaleDateString('es-HN') : 'Pendiente',
      item.FechaDevolucion ? new Date(item.FechaDevolucion).toLocaleDateString('es-HN') : 'Pendiente',
      String(item.Entregado ?? 'No'),
    ]);

    const docDefinition: TDocumentDefinitions = {
        defaultStyle: {
            fontSize: 10,
            noWrap: true,
        },
        content: [
        { text: 'Reporte de Préstamos de Herramientas', style: 'header' },
        {
          text: `Fecha de emisión: ${new Date().toLocaleDateString('es-HN')}`,
          style: 'subheader',
        },
        {
          table: {
            headerRows: 1,
            // 2. 5 anchos para las 5 columnas
            widths: ['auto', 'auto', 'auto', 'auto', 'auto', 'auto'],
            body: [
              // 3. 5 encabezados alineados con las 5 columnas
              [
                { text: 'Código', bold: true, fillColor: '#eeeeee' },
                { text: 'Herramienta', bold: true, fillColor: '#eeeeee' },
                { text: 'Nombre', bold: true, fillColor: '#eeeeee' },
                { text: 'Fecha Préstamo', bold: true, fillColor: '#eeeeee' },
                { text: 'Fecha Devolución', bold: true, fillColor: '#eeeeee' },
                { text: 'Entregado', bold: true, fillColor: '#eeeeee' },
              ],
              ...filas,
            ],
          },
          layout: 'lightHorizontalLines',
        },
      ],
      styles: {
        header: { fontSize: 18, bold: true, margin: [0, 0, 0, 4] },
        subheader: { fontSize: 11, color: '#555555', margin: [0, 0, 0, 15] },
      },
    };

    return this.printerService.createDocument(docDefinition);
  }
}
