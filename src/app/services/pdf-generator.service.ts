import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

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

  async generatePdf(htmlContent: string, fileName = 'document.pdf', customOptions?: Partial<PdfOptions>): Promise<void> {
    try {

      // Dynamic imports for PDFMake and fonts
      const pdfMakeModule = await import('pdfmake/build/pdfmake');
      const pdfFontsModule = await import('pdfmake/build/vfs_fonts');
      const htmlToPdfmakeModule = await import('html-to-pdfmake');

      // Get the actual pdfMake instance (handle both ESM and CJS exports)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const pdfMake = (pdfMakeModule as any).default || pdfMakeModule;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const pdfFonts = (pdfFontsModule as any).default || pdfFontsModule;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const htmlToPdfmake = (htmlToPdfmakeModule as any).default || htmlToPdfmakeModule;

      // Set up fonts
      pdfMake.vfs = pdfFonts.pdfMake ? pdfFonts.pdfMake.vfs : pdfFonts.vfs;

      // Create a temporary div to hold the HTML content
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = htmlContent;

      // Remove only empty paragraphs (not br tags - those are needed for line breaks)
      const allParagraphs = tempDiv.querySelectorAll('p');
      allParagraphs.forEach(p => {
        // Remove paragraph if it's completely empty or only contains whitespace
        const text = p.textContent?.trim();
        const hasOnlyBr = p.childNodes.length === 1 && p.querySelector('br');
        if (!text || hasOnlyBr) {
          p.remove();
        }
      });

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
          h6: { margin: [0, 0, 0, 0] },
          br: { margin: [0, 0, 0, 0] }
        }
      });

      // Remove the temporary div
      document.body.removeChild(tempDiv);

      // Recursively fix margins in the PDFMake content tree
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const fixMargins = (node: any): any => {
        if (!node) return node;

        if (Array.isArray(node)) {
          return node.map(item => fixMargins(item));
        }

        if (typeof node === 'object') {
          // Fix margin for this node based on its style
          if (node.style === 'html-h1') {
            node.margin = [0, 0, 0, 4];
          } else if (node.style === 'html-h2') {
            node.margin = [0, 0, 0, 3];
          } else if (node.style === 'html-h3') {
            node.margin = [0, 0, 0, 2];
          } else if (node.style === 'html-h4') {
            node.margin = [0, 0, 0, 2];
          } else if (node.style === 'html-p') {
            node.margin = [0, 0, 0, 4];
          } else if (node.style === 'html-ul' || node.style === 'html-ol') {
            node.margin = [0, 2, 0, 4];
          } else if (node.style === 'html-li') {
            node.margin = [0, 0, 0, 1];
          } else if (node.margin) {
            // If it has a margin but no recognized style, minimize it
            node.margin = [0, 0, 0, 2];
          }

          // Recursively fix children
          if (node.stack) {
            node.stack = fixMargins(node.stack);
          }
          if (node.text && Array.isArray(node.text)) {
            node.text = fixMargins(node.text);
          }
          if (node.ul) {
            node.ul = fixMargins(node.ul);
          }
          if (node.ol) {
            node.ol = fixMargins(node.ol);
          }
          if (node.table) {
            if (node.table.body) {
              node.table.body = fixMargins(node.table.body);
            }
          }
        }

        return node;
      };

      const fixedContent = fixMargins(content);

      // Define the document definition with professional styling
      const docDefinition = {
        content: fixedContent,
        defaultStyle: {
          font: 'Roboto',
          fontSize: 10,
          alignment: 'justify',
          lineHeight: 1.15
        },
        styles: {
          'h1': { fontSize: 16, bold: true, margin: [0, 0, 0, 4] as [number, number, number, number], lineHeight: 1 },
          'h2': { fontSize: 13, bold: true, margin: [0, 0, 0, 3] as [number, number, number, number], lineHeight: 1 },
          'h3': { fontSize: 11, bold: true, margin: [0, 0, 0, 2] as [number, number, number, number], lineHeight: 1 },
          'h4': { fontSize: 10, bold: true, margin: [0, 0, 0, 2] as [number, number, number, number], lineHeight: 1 },
          'p': { margin: [0, 0, 0, 4] as [number, number, number, number], alignment: 'justify', lineHeight: 1.15 },
          'ul': { margin: [0, 2, 0, 4] as [number, number, number, number] },
          'ol': { margin: [0, 2, 0, 4] as [number, number, number, number] },
        },
        pageMargins: customOptions?.margin || this.defaultOptions.margin,

        // Add pagination in footer, right corner
        footer: function (currentPage: number, pageCount: number) {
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
      if (environment.debug?.enableApiLogging) {
        console.log('PDF generation complete.');
      }

    } catch (error) {
      console.error('PDF generation error with PDFMake:', error);
      throw new Error('Failed to generate PDF: ' + (error as Error).message);
    }
  }

  getExecutiveOptions(fileName = 'Executive_CV.pdf'): Partial<PdfOptions> {
    return {
      filename: fileName,
      margin: [43, 43, 43, 57], // [left, top, right, bottom] in pt - 15mm sides, 20mm bottom (printer-safe)
    };
  }

  getExtendedOptions(fileName = 'Extended_CV.pdf'): Partial<PdfOptions> {
    return {
      filename: fileName,
      margin: [57, 57, 57, 57], // [left, top, right, bottom] in pt - 20mm all around (professional binding margins)
    };
  }
}
