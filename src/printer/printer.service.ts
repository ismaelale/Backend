import { Injectable } from '@nestjs/common';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import type { TDocumentDefinitions } from 'pdfmake/interfaces.js';

const require = createRequire(import.meta.url);
const pdfMake = require('pdfmake');

@Injectable()
export class PrinterService {
  constructor() {
    const fonts = {
      Roboto: {
        normal: join(process.cwd(), 'Fonts/Roboto-Regular.ttf'),
        bold: join(process.cwd(), 'Fonts/Roboto-Medium.ttf'),
        italics: join(process.cwd(), 'Fonts/Roboto-Italic.ttf'),
        bolditalics: join(process.cwd(), 'Fonts/Roboto-MediumItalic.ttf'),
      },
    };
    pdfMake.addFonts(fonts);
  }

  async createDocument(docDefinition: TDocumentDefinitions): Promise<Buffer> {
    const pdfDoc = pdfMake.createPdf(docDefinition);
    return await pdfDoc.getBuffer();
  }
}
