import { Injectable } from '@angular/core';
import html2pdf from 'html2pdf.js';

export interface PdfOptions {
  filename: string;
  margin: number | [number, number, number, number];
  image: { type: 'jpeg' | 'png' | 'webp'; quality: number };
  html2canvas: {
    scale: number;
    useCORS: boolean;
    letterRendering: boolean;
    allowTaint: boolean;
  };
  jsPDF: {
    unit: string;
    format: string;
    orientation: 'portrait' | 'landscape';
    compress: boolean;
  };
  pagebreak: {
    mode: string[];
    before?: string;
    after?: string;
    avoid?: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class PdfGeneratorService {
  
  private readonly defaultOptions: PdfOptions = {
    filename: 'CV.pdf',
    margin: [20, 15, 20, 15], // [top, right, bottom, left] in mm
    image: { 
      type: 'jpeg', 
      quality: 0.95 
    },
    html2canvas: {
      scale: 2, // Higher scale for better quality
      useCORS: true,
      letterRendering: true,
      allowTaint: false
    },
    jsPDF: { 
      unit: 'mm', 
      format: 'a4', 
      orientation: 'portrait',
      compress: true
    },
    pagebreak: {
      mode: ['avoid-all', 'css', 'legacy'],
      before: '.page-break-before',
      after: '.page-break-after',
      avoid: '.page-break-avoid'
    }
  };

  constructor() {}

  /**
   * Generate PDF from HTML content with professional CV styling
   */
  async generatePdf(
    htmlContent: string, 
    fileName: string = 'Jose_Joaquin_Alvarez_Munoz_CV.pdf',
    customOptions?: Partial<PdfOptions>
  ): Promise<void> {
    try {
      console.log('🎯 Starting PDF generation...');
      console.log('📄 Content length:', htmlContent?.length || 0);
      
      if (!htmlContent || htmlContent.trim().length === 0) {
        throw new Error('No HTML content provided for PDF generation');
      }

      // Simplified options for better compatibility
      const options = {
        margin: 1,
        filename: fileName,
        image: { type: 'jpeg' as const, quality: 0.98 },
        html2canvas: { 
          scale: 2,
          useCORS: true,
          allowTaint: true,
          backgroundColor: '#ffffff'
        },
        jsPDF: { 
          unit: 'in', 
          format: 'letter', 
          orientation: 'portrait' as const
        }
      };

      // Create a VISIBLE container for debugging (we'll make it visible temporarily)
      const container = document.createElement('div');
      container.style.position = 'fixed';
      container.style.left = '50px';
      container.style.top = '50px';
      container.style.width = '700px';
      container.style.height = '500px';
      container.style.backgroundColor = 'white';
      container.style.border = '3px solid red';
      container.style.padding = '20px';
      container.style.margin = '0';
      container.style.fontFamily = 'Times, serif';
      container.style.fontSize = '12pt';
      container.style.lineHeight = '1.4';
      container.style.color = 'black';
      container.style.zIndex = '10000';
      container.style.overflow = 'auto';
      container.style.boxShadow = '0 4px 8px rgba(0,0,0,0.3)';
      
      // Process HTML content for professional PDF formatting
      let processedContent = htmlContent;
      
      // Enhance content with professional CV styling
      processedContent = processedContent.replace(/<h1>/gi, '<h1 style="color: #2c3e50; font-size: 22pt; margin: 0 0 16pt 0; font-weight: bold; text-align: center; border-bottom: 2pt solid #3498db; padding-bottom: 8pt;">');
      processedContent = processedContent.replace(/<h2>/gi, '<h2 style="color: #34495e; font-size: 16pt; margin: 16pt 0 8pt 0; font-weight: 600; border-bottom: 1pt solid #bdc3c7; padding-bottom: 4pt;">');
      processedContent = processedContent.replace(/<h3>/gi, '<h3 style="color: #2c3e50; font-size: 14pt; margin: 12pt 0 6pt 0; font-weight: 600;">');
      processedContent = processedContent.replace(/<p>/gi, '<p style="color: #333; font-size: 11pt; margin: 6pt 0; line-height: 1.4; text-align: justify;">');
      processedContent = processedContent.replace(/<ul>/gi, '<ul style="color: #333; font-size: 11pt; margin: 8pt 0 8pt 20pt; line-height: 1.4;">');
      processedContent = processedContent.replace(/<ol>/gi, '<ol style="color: #333; font-size: 11pt; margin: 8pt 0 8pt 20pt; line-height: 1.4;">');
      processedContent = processedContent.replace(/<li>/gi, '<li style="color: #333; margin: 3pt 0;">');
      processedContent = processedContent.replace(/<strong>/gi, '<strong style="color: #2c3e50; font-weight: 600;">');
      processedContent = processedContent.replace(/<em>/gi, '<em style="color: #7f8c8d; font-style: italic;">');
      
      // Create test content if original content is empty or problematic
      const testContent = `
        <h1>José Joaquín Álvarez Muñoz</h1>
        <h2>Professional CV - Test Generation</h2>
        <p><strong>Content Status:</strong> Original content length = ${htmlContent?.length || 0}</p>
        <p>This is a test PDF to verify the generation is working.</p>
        <hr>
        <h3>Original Content Preview:</h3>
        <div style="border: 1px solid #ccc; padding: 10px; background: #f9f9f9; font-size: 10pt;">
          ${processedContent ? processedContent.substring(0, 1000) + '...' : 'No content available'}
        </div>
      `;

      // Use test content for now to ensure PDF works
      const finalContent = `
        <div style="color: black; font-family: Arial, sans-serif; font-size: 12pt; line-height: 1.4; background: white; padding: 20px;">
          ${testContent}
        </div>
      `;
      
      container.innerHTML = finalContent;
      
      // Add container to DOM (visible for debugging)
      document.body.appendChild(container);
      console.log('📦 VISIBLE PDF container added - you should see a RED border');
      console.log('📄 Content length:', container.innerHTML.length);
      console.log('📝 Content preview:', container.innerHTML.substring(0, 300));
      
      // Wait for rendering and show user the content
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const shouldProceed = confirm('You should see the content in a RED bordered box. Does it look correct? Click OK to generate PDF, Cancel to stop.');
      
      if (!shouldProceed) {
        document.body.removeChild(container);
        throw new Error('PDF generation cancelled by user');
      }
      
      console.log('🔄 User confirmed content looks good, generating PDF...');
      
      // Simple, reliable options for PDF generation
      const pdfOptions = {
        margin: 20,
        filename: fileName,
        image: { 
          type: 'jpeg' as const, 
          quality: 0.95 
        },
        html2canvas: { 
          scale: 2,
          useCORS: true,
          allowTaint: true,
          backgroundColor: 'white',
          logging: true
        },
        jsPDF: { 
          unit: 'mm', 
          format: 'a4', 
          orientation: 'portrait' as const
        }
      };
      
      try {
        console.log('About to call html2pdf with options:', pdfOptions);
        
        // Generate the PDF
        const result = await html2pdf().from(container).set(pdfOptions).save();
        console.log('✅ PDF generated successfully!', result);
        
        alert('PDF generation completed! Check your downloads folder.');
        
      } catch (pdfError) {
        console.error('❌ PDF generation failed:', pdfError);
        alert(`PDF generation failed: ${pdfError instanceof Error ? pdfError.message : String(pdfError)}`);
        throw pdfError;
      } finally {
        // Clean up the container after a delay
        setTimeout(() => {
          if (document.body.contains(container)) {
            document.body.removeChild(container);
            console.log('Container removed from DOM');
          }
        }, 3000);
      }

    } catch (error) {
      console.error('❌ PDF generation error:', error);
      throw new Error(`Failed to generate PDF: ${error}`);
    }
  }

  /**
   * Generate PDF from a DOM element
   */
  async generatePdfFromElement(
    element: HTMLElement, 
    fileName: string = 'Jose_Joaquin_Alvarez_Munoz_CV.pdf',
    customOptions?: Partial<PdfOptions>
  ): Promise<void> {
    try {
      const options: PdfOptions = {
        ...this.defaultOptions,
        ...customOptions,
        filename: fileName
      };

      // Clone the element to avoid modifying the original
      const clonedElement = element.cloneNode(true) as HTMLElement;
      const container = this.createPdfContainer(clonedElement.innerHTML);
      document.body.appendChild(container);

      // Wait for any images to load
      await this.waitForImages(container);

      // Generate the PDF
      await html2pdf()
        .set(options)
        .from(container)
        .save();

      // Clean up
      document.body.removeChild(container);

    } catch (error) {
      console.error('Error generating PDF from element:', error);
      throw new Error('Failed to generate PDF from element. Please try again.');
    }
  }

  /**
   * Create a styled container for PDF generation
   */
  private createPdfContainer(htmlContent: string): HTMLElement {
    const container = document.createElement('div');
    container.style.position = 'absolute';
    container.style.left = '-9999px';
    container.style.top = '0';
    container.style.width = '794px'; // A4 width in pixels at 96 DPI
    container.style.minHeight = '1123px'; // A4 height in pixels at 96 DPI
    container.style.padding = '0';
    container.style.margin = '0';
    container.style.backgroundColor = '#ffffff';
    container.className = 'pdf-container';

    // Apply professional CV styles
    container.innerHTML = `
      <style>
        .pdf-container {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          font-size: 11px;
          line-height: 1.4;
          color: #333;
          background: white;
          padding: 0;
          margin: 0;
        }
        
        .pdf-container h1 {
          font-size: 24px;
          font-weight: 700;
          color: #2c3e50;
          margin: 0 0 8px 0;
          padding: 0;
          border-bottom: 2px solid #3498db;
          padding-bottom: 8px;
          page-break-after: avoid;
        }
        
        .pdf-container h2 {
          font-size: 16px;
          font-weight: 600;
          color: #34495e;
          margin: 16px 0 8px 0;
          padding: 0;
          border-bottom: 1px solid #bdc3c7;
          padding-bottom: 4px;
          page-break-after: avoid;
        }
        
        .pdf-container h3 {
          font-size: 14px;
          font-weight: 600;
          color: #2c3e50;
          margin: 12px 0 6px 0;
          page-break-after: avoid;
        }
        
        .pdf-container h4, .pdf-container h5, .pdf-container h6 {
          font-size: 12px;
          font-weight: 600;
          color: #34495e;
          margin: 10px 0 4px 0;
          page-break-after: avoid;
        }
        
        .pdf-container p {
          margin: 6px 0;
          text-align: justify;
          font-size: 11px;
          line-height: 1.4;
        }
        
        .pdf-container ul, .pdf-container ol {
          margin: 6px 0 6px 20px;
          padding: 0;
        }
        
        .pdf-container li {
          margin: 3px 0;
          font-size: 11px;
          line-height: 1.4;
        }
        
        .pdf-container strong, .pdf-container b {
          font-weight: 600;
          color: #2c3e50;
        }
        
        .pdf-container em, .pdf-container i {
          font-style: italic;
          color: #7f8c8d;
        }
        
        .pdf-container code {
          font-family: 'Courier New', monospace;
          font-size: 10px;
          background-color: #f8f9fa;
          padding: 1px 4px;
          border-radius: 2px;
          border: 1px solid #e9ecef;
        }
        
        .pdf-container pre {
          font-family: 'Courier New', monospace;
          font-size: 10px;
          background-color: #f8f9fa;
          padding: 8px;
          border-radius: 4px;
          border: 1px solid #e9ecef;
          overflow-wrap: break-word;
          white-space: pre-wrap;
          margin: 8px 0;
        }
        
        .pdf-container blockquote {
          border-left: 3px solid #3498db;
          padding-left: 12px;
          margin: 8px 0;
          font-style: italic;
          color: #7f8c8d;
        }
        
        .pdf-container table {
          width: 100%;
          border-collapse: collapse;
          margin: 8px 0;
          font-size: 10px;
        }
        
        .pdf-container th, .pdf-container td {
          border: 1px solid #bdc3c7;
          padding: 6px 8px;
          text-align: left;
        }
        
        .pdf-container th {
          background-color: #ecf0f1;
          font-weight: 600;
          color: #2c3e50;
        }
        
        .pdf-container hr {
          border: none;
          border-top: 1px solid #bdc3c7;
          margin: 16px 0;
        }
        
        .pdf-container a {
          color: #3498db;
          text-decoration: none;
          font-weight: 500;
        }
        
        .pdf-container a:hover {
          text-decoration: underline;
        }
        
        /* Page break utilities */
        .page-break-before {
          page-break-before: always;
        }
        
        .page-break-after {
          page-break-after: always;
        }
        
        .page-break-avoid {
          page-break-inside: avoid;
        }
        
        /* Ensure sections don't break awkwardly */
        .pdf-container h1, .pdf-container h2, .pdf-container h3 {
          page-break-inside: avoid;
        }
        
        /* Contact information styling */
        .pdf-container p:first-child {
          margin-top: 0;
        }
        
        /* Professional spacing for CV sections */
        .pdf-container > *:first-child {
          margin-top: 0 !important;
        }
        
        .pdf-container > *:last-child {
          margin-bottom: 0 !important;
        }
        
        /* Hide any interactive elements that shouldn't appear in PDF */
        .pdf-container button,
        .pdf-container input,
        .pdf-container select,
        .pdf-container textarea,
        .pdf-container .no-print {
          display: none !important;
        }
      </style>
      <div class="cv-content page-break-avoid">
        ${htmlContent}
      </div>
    `;

    return container;
  }

  /**
   * Wait for all images in the container to load
   */
  private waitForImages(container: HTMLElement): Promise<void> {
    const images = container.getElementsByTagName('img');
    const imagePromises: Promise<void>[] = [];

    for (let i = 0; i < images.length; i++) {
      const img = images[i];
      if (!img.complete) {
        imagePromises.push(
          new Promise((resolve) => {
            img.onload = () => resolve();
            img.onerror = () => resolve(); // Resolve even on error to continue
            // Timeout after 5 seconds
            setTimeout(() => resolve(), 5000);
          })
        );
      }
    }

    return Promise.all(imagePromises).then(() => {});
  }

  /**
   * Get professional CV options for executive/compact CV
   */
  getExecutiveOptions(fileName: string = 'Jose_Joaquin_Alvarez_Munoz_Executive_CV.pdf'): Partial<PdfOptions> {
    return {
      filename: fileName,
      margin: [15, 12, 15, 12],
      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait',
        compress: true
      }
    };
  }

  /**
   * Get professional CV options for extended/detailed CV
   */
  getExtendedOptions(fileName: string = 'Jose_Joaquin_Alvarez_Munoz_Extended_CV.pdf'): Partial<PdfOptions> {
    return {
      filename: fileName,
      margin: [20, 15, 20, 15],
      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait',
        compress: true
      }
    };
  }


}