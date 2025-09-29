import { Injectable } from '@angular/core';

export interface PdfOptions {
  filename: string;
  margin: [number, number, number, number];
}

@Injectable({
  providedIn: 'root'
})
export class PdfGeneratorService {
  
  private readonly defaultOptions: Partial<PdfOptions> = {
    filename: 'CV.pdf',
    margin: [43, 43, 43, 43], // [left, top, right, bottom] in pt - 15mm printer-safe margins
  };

  constructor() {}

  async generatePdf(htmlContent: string, fileName: string = 'document.pdf', customOptions?: Partial<PdfOptions>): Promise<void> {
    try {

      // Dynamic imports for PDFMake and fonts
      const pdfMakeModule = await import('pdfmake/build/pdfmake');
      const pdfFontsModule = await import('pdfmake/build/vfs_fonts');
      const htmlToPdfmakeModule = await import('html-to-pdfmake');

      // Get the actual pdfMake instance
      const pdfMake = (pdfMakeModule as any).default || pdfMakeModule;
      const pdfFonts = (pdfFontsModule as any).default || pdfFontsModule;
      const htmlToPdfmake = (htmlToPdfmakeModule as any).default || htmlToPdfmakeModule;

      // Set up fonts
      pdfMake.vfs = pdfFonts.pdfMake ? pdfFonts.pdfMake.vfs : pdfFonts.vfs;

      // Create a temporary div to hold the HTML content
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = htmlContent;
      document.body.appendChild(tempDiv);

        // Convert HTML to PDFMake format with forced margins for all elements
        const content = htmlToPdfmake(tempDiv.innerHTML, {
          defaultStyles: {
            p: { margin: [0, 0, 0, 0] },
            div: { margin: [0, 0, 0, 0] },
            h1: { margin: [0, 0, 0, 0] },
            h2: { margin: [0, 0, 0, 0] },
            h3: { margin: [0, 0, 0, 0] },
            h4: { margin: [0, 0, 0, 0] },
            h5: { margin: [0, 0, 0, 0] },
            h6: { margin: [0, 0, 0, 0] }
          }
        });

      // Remove the temporary div
      document.body.removeChild(tempDiv);

      // Define the document definition with professional styling
      const docDefinition = {
        content: content,
        defaultStyle: {
          font: 'Roboto',
          alignment: 'justify'
        },
        styles: {
          'h1': { fontSize: 20, bold: true, margin: [0, 0, 0, 0] as [number, number, number, number] },
          'h2': { fontSize: 16, bold: true, margin: [0, 0, 0, 0] as [number, number, number, number] },
          'h3': { fontSize: 14, bold: true, margin: [0, 0, 0, 0] as [number, number, number, number] },
          'h4': { fontSize: 12, bold: true, margin: [0, 0, 0, 0] as [number, number, number, number] },
          'p': { margin: [0, 0, 0, 0] as [number, number, number, number], alignment: 'justify' },
          'ul': { margin: [0, 0, 0, 0] as [number, number, number, number] },
          'ol': { margin: [0, 0, 0, 0] as [number, number, number, number] },
        },
        pageMargins: customOptions?.margin || this.defaultOptions.margin,
        
        // Add pagination in footer, right corner
        footer: function(currentPage: number, pageCount: number) {
          return {
            text: `Page ${currentPage} of ${pageCount}`,
            alignment: 'right',
            fontSize: 9,
            color: '#666666',
            margin: [0, 0, 35, 20] as [number, number, number, number] // [left, top, right, bottom]
          };
        }
      };

      pdfMake.createPdf(docDefinition).download(fileName);
      console.log('PDF generation complete.');

    } catch (error) {
      console.error('PDF generation error with PDFMake:', error);
      throw new Error('Failed to generate PDF: ' + (error as Error).message);
    }
  }

  getExecutiveOptions(fileName: string = 'Executive_CV.pdf'): Partial<PdfOptions> {
    return {
      filename: fileName,
      margin: [43, 43, 43, 57], // [left, top, right, bottom] in pt - 15mm sides, 20mm bottom (printer-safe)
    };
  }

  getExtendedOptions(fileName: string = 'Extended_CV.pdf'): Partial<PdfOptions> {
    return {
      filename: fileName,
      margin: [57, 57, 57, 57], // [left, top, right, bottom] in pt - 20mm all around (professional binding margins)
    };
  }
}
