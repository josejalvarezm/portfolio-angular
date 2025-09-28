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

      // Create a modal overlay to hide the page content during PDF generation
      const overlay = document.createElement('div');
      overlay.id = 'pdf-overlay-' + Date.now();
      overlay.style.position = 'fixed';
      overlay.style.top = '0';
      overlay.style.left = '0';
      overlay.style.width = '100%';
      overlay.style.height = '100%';
      overlay.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
      overlay.style.zIndex = '9999';
      overlay.style.display = 'flex';
      overlay.style.alignItems = 'center';
      overlay.style.justifyContent = 'center';
      overlay.style.fontFamily = 'Arial, sans-serif';
      overlay.innerHTML = `
        <div style="text-align: center; padding: 20px; background: white; border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.15);">
          <div style="width: 50px; height: 50px; border: 4px solid #f3f3f3; border-top: 4px solid #3498db; border-radius: 50%; animation: spin 2s linear infinite; margin: 0 auto 15px;"></div>
          <h3 style="margin: 0 0 10px 0; color: #2c3e50;">Generating PDF...</h3>
          <p style="margin: 0; color: #7f8c8d; font-size: 14px;">Please wait while we prepare your CV</p>
          <style>
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          </style>
        </div>
      `;

      // Create container with BODY positioning (html2pdf works best with body children)
      const container = document.createElement('div');
      container.id = 'pdf-content-' + Date.now();
      container.style.position = 'static'; // Static positioning works better
      container.style.width = '8in';
      container.style.minHeight = '10in';
      container.style.backgroundColor = 'white';
      container.style.padding = '0.5in';
      container.style.margin = '20px auto';
      container.style.fontFamily = 'Arial, sans-serif';
      container.style.fontSize = '12px';
      container.style.lineHeight = '1.4';
      container.style.color = 'black';
      container.style.display = 'block';
      container.style.pageBreakInside = 'avoid';
      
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
      
      // Simplified content with basic inline styles that html2pdf can handle
      const simpleContent = `
        <div style="font-family: Arial, sans-serif; font-size: 12px; line-height: 1.4; color: black;">
          <h1 style="font-size: 20px; color: black; margin-bottom: 10px; text-align: center;">José Joaquín Álvarez Muñoz</h1>
          <h2 style="font-size: 16px; color: black; margin: 15px 0 8px 0;">Professional CV</h2>
          <p style="font-size: 12px; color: black; margin: 5px 0;">
            Content Length: ${htmlContent?.length || 0} characters
          </p>
          <hr style="margin: 15px 0; border: 1px solid black;">
          <div style="font-size: 11px; color: black; line-height: 1.3;">
            ${processedContent || 'No content processed'}
          </div>
        </div>
      `;
      
      container.innerHTML = simpleContent;
      
      // Add overlay first to cover the page
      document.body.appendChild(overlay);
      
      // Insert at the very beginning of body (some html2pdf versions are picky about this)
      document.body.insertBefore(container, document.body.firstChild);
      
      console.log('📦 Container added to DOM with ID:', container.id);
      console.log('📄 Container dimensions:', container.offsetWidth, 'x', container.offsetHeight);
      console.log('📝 Content ready for PDF');
      
      // Wait for rendering (reduced time for smoother UX)
      await new Promise(resolve => setTimeout(resolve, 800));
      
      console.log('🔄 Starting PDF generation (no user confirmation this time)...');
      
      // Minimal, most compatible options
      const pdfOptions = {
        margin: 0.5,
        filename: fileName,
        image: { type: 'jpeg' as const, quality: 0.9 },
        html2canvas: { 
          scale: 1,
          logging: true,
          allowTaint: true,
          useCORS: true
        },
        jsPDF: { 
          unit: 'in', 
          format: 'letter', 
          orientation: 'portrait' as const
        }
      };
      
      try {
        console.log('Calling html2pdf with element ID:', container.id);
        console.log('Element exists in DOM:', document.getElementById(container.id) !== null);
        console.log('Element has content:', container.innerHTML.length > 0);
        
        // Try a different approach - use the element directly
        const element = document.getElementById(container.id);
        if (!element) {
          throw new Error('Container element not found in DOM');
        }
        
        // Generate PDF using the element reference
        await html2pdf(element, pdfOptions);
        console.log('✅ PDF generated using element reference');
        
      } catch (pdfError) {
        console.error('❌ First method failed, trying alternative approach:', pdfError);
        
        try {
          // Alternative: Try html2pdf with .from() method
          await html2pdf().from(container).set(pdfOptions).save();
          console.log('✅ PDF generated using .from() method');
        } catch (secondError) {
          console.error('❌ Second method also failed:', secondError);
          alert(`PDF generation failed. Error: ${secondError instanceof Error ? secondError.message : String(secondError)}`);
          throw secondError;
        }
      } finally {
        // Clean up both container and overlay after PDF generation
        setTimeout(() => {
          if (document.body.contains(container)) {
            document.body.removeChild(container);
            console.log('PDF container cleaned up');
          }
          if (document.body.contains(overlay)) {
            document.body.removeChild(overlay);
            console.log('PDF overlay cleaned up');
          }
          console.log('PDF generation complete, cleanup finished');
        }, 1000); // Reduced cleanup time for better UX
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