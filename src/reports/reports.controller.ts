import { Controller, Get, Header, StreamableFile } from '@nestjs/common';
import { ReportsService } from './reports.service.js';

@Controller('api/reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('reporte-prestamo')
  @Header('Content-Type', 'application/pdf')
  @Header('Content-Disposition', 'inline; filename="reporte-prestamo.pdf"')
  async getReport(): Promise<StreamableFile> {
    const pdfBuffer = await this.reportsService.generateDoc();
    return new StreamableFile(pdfBuffer);
  }
}
