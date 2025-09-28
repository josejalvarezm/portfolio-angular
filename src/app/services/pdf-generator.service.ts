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
    margin: [25, 20, 25, 20], // [top, right, bottom, left] in mm - increased margins to prevent truncation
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

      // Increased margins to prevent text truncation - ensure content fits within page boundaries
      const marginSettings: [number, number, number, number] = [20, 20, 20, 15]; // [top, right, bottom, left] in mm - generous margins for all sides
      const options = {
        margin: marginSettings,
        filename: fileName,
        image: { 
          type: 'png' as const, 
          quality: 1.0 // Maximum quality for crisp text
        },
        html2canvas: { 
          scale: 3, // Higher scale for sharper text
          useCORS: true,
          allowTaint: true,
          backgroundColor: '#ffffff',
          letterRendering: true, // Better text rendering
          dpi: 300, // High DPI for print quality
          width: 2480, // High resolution width (8.5" * 300dpi)
          height: 3508, // High resolution height (11.7" * 300dpi)
          scrollX: 0,
          scrollY: 0
        },
        jsPDF: { 
          unit: 'mm', 
          format: 'a4', 
          orientation: 'portrait' as const,
          compress: false // Disable compression for better quality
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
      overlay.style.fontFamily = "'Metropolis', 'Clarity City', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
      overlay.innerHTML = `
        <div style="text-align: center; padding: 20px; background: white; border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.15); font-family: 'Metropolis', 'Clarity City', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;">
          <div style="width: 50px; height: 50px; border: 4px solid #f3f3f3; border-top: 4px solid #3498db; border-radius: 50%; animation: spin 2s linear infinite; margin: 0 auto 15px;"></div>
          <h3 style="margin: 0 0 10px 0; color: #2c3e50; font-family: 'Metropolis', 'Clarity City', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; font-weight: 600;">Generating PDF...</h3>
          <p style="margin: 0; color: #7f8c8d; font-size: 14px; font-family: 'Metropolis', 'Clarity City', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;">Please wait while we prepare your CV</p>
          <style>
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          </style>
        </div>
      `;

      // Create container optimized for high-quality text rendering
      const container = document.createElement('div');
      container.id = 'pdf-content-' + Date.now();
      container.style.position = 'static'; // Static positioning works better
      const contentWidth = 210 - 15 - 20; // A4 width (210mm) - left margin - right margin
      container.style.width = `${contentWidth}mm`; // Set width to available page area
      container.style.boxSizing = 'border-box'; // Include padding and border in the element's total width and height
      container.style.backgroundColor = 'white';
      container.style.padding = '0'; // No padding - let margins handle spacing
      container.style.margin = '0 auto';
      container.style.fontFamily = '"Segoe UI", "Helvetica Neue", Arial, sans-serif'; // Modern professional font for PDF
      container.style.fontSize = '12pt'; // Use points for better PDF rendering
      container.style.lineHeight = '1.5';
      container.style.color = '#000000'; // Pure black for crisp text
      container.style.display = 'block';
      container.style.pageBreakInside = 'avoid';
      container.style.textRendering = 'optimizeLegibility'; // Better text rendering
      // Font smoothing properties for better text quality
      const styleEl = container.style as any;
      styleEl.fontSmooth = 'always';
      styleEl.webkitFontSmoothing = 'antialiased';
      styleEl.mozOsxFontSmoothing = 'grayscale';
      
      // Process HTML content for professional PDF formatting
      let processedContent = htmlContent;
      
      // Enhance content with consistent modern professional font throughout
      processedContent = processedContent.replace(/<h1>/gi, '<h1 style="color: #000000; font-family: \'Segoe UI\', \'Helvetica Neue\', Arial, sans-serif; font-size: 18pt; margin: 0 0 12pt 0; font-weight: bold; text-align: center; border-bottom: 1pt solid #000000; padding-bottom: 6pt;">');
      processedContent = processedContent.replace(/<h2>/gi, '<h2 style="color: #000000; font-family: \'Segoe UI\', \'Helvetica Neue\', Arial, sans-serif; font-size: 14pt; margin: 12pt 0 6pt 0; font-weight: bold; border-bottom: 0.5pt solid #666666; padding-bottom: 2pt;">');
      processedContent = processedContent.replace(/<h3>/gi, '<h3 style="color: #000000; font-family: \'Segoe UI\', \'Helvetica Neue\', Arial, sans-serif; font-size: 12pt; margin: 8pt 0 4pt 0; font-weight: bold;">');
      processedContent = processedContent.replace(/<h4>/gi, '<h4 style="color: #000000; font-family: \'Segoe UI\', \'Helvetica Neue\', Arial, sans-serif; font-size: 11pt; margin: 6pt 0 3pt 0; font-weight: bold;">');
      processedContent = processedContent.replace(/<h5>/gi, '<h5 style="color: #000000; font-family: \'Segoe UI\', \'Helvetica Neue\', Arial, sans-serif; font-size: 10pt; margin: 4pt 0 2pt 0; font-weight: bold;">');
      processedContent = processedContent.replace(/<h6>/gi, '<h6 style="color: #000000; font-family: \'Segoe UI\', \'Helvetica Neue\', Arial, sans-serif; font-size: 9pt; margin: 3pt 0 2pt 0; font-weight: bold;">');
      processedContent = processedContent.replace(/<p>/gi, '<p style="color: #000000; font-family: \'Segoe UI\', \'Helvetica Neue\', Arial, sans-serif; font-size: 11pt; margin: 4pt 0; line-height: 1.4; text-align: justify;">');
      processedContent = processedContent.replace(/<ul>/gi, '<ul style="color: #000000; font-family: \'Segoe UI\', \'Helvetica Neue\', Arial, sans-serif; font-size: 11pt; margin: 6pt 0 6pt 15pt; line-height: 1.4;">');
      processedContent = processedContent.replace(/<ol>/gi, '<ol style="color: #000000; font-family: \'Segoe UI\', \'Helvetica Neue\', Arial, sans-serif; font-size: 11pt; margin: 6pt 0 6pt 15pt; line-height: 1.4;">');
      processedContent = processedContent.replace(/<li>/gi, '<li style="color: #000000; font-family: \'Segoe UI\', \'Helvetica Neue\', Arial, sans-serif; font-size: 11pt; margin: 2pt 0; line-height: 1.4;">');
      processedContent = processedContent.replace(/<strong>/gi, '<strong style="color: #000000; font-family: \'Segoe UI\', \'Helvetica Neue\', Arial, sans-serif; font-weight: bold;">');
      processedContent = processedContent.replace(/<em>/gi, '<em style="color: #000000; font-family: \'Segoe UI\', \'Helvetica Neue\', Arial, sans-serif; font-style: italic;">');
      processedContent = processedContent.replace(/<b>/gi, '<b style="color: #000000; font-family: \'Segoe UI\', \'Helvetica Neue\', Arial, sans-serif; font-weight: bold;">');
      processedContent = processedContent.replace(/<i>/gi, '<i style="color: #000000; font-family: \'Segoe UI\', \'Helvetica Neue\', Arial, sans-serif; font-style: italic;">');
      processedContent = processedContent.replace(/<span>/gi, '<span style="color: #000000; font-family: \'Segoe UI\', \'Helvetica Neue\', Arial, sans-serif;">');
      processedContent = processedContent.replace(/<div>/gi, '<div style="color: #000000; font-family: \'Segoe UI\', \'Helvetica Neue\', Arial, sans-serif;">');
      processedContent = processedContent.replace(/<a>/gi, '<a style="color: #000000; font-family: \'Segoe UI\', \'Helvetica Neue\', Arial, sans-serif; text-decoration: underline;">');
      processedContent = processedContent.replace(/<code>/gi, '<code style="color: #000000; font-family: \'Consolas\', \'Monaco\', \'Courier New\', monospace; background-color: #f5f5f5; padding: 1pt 2pt;">');
      processedContent = processedContent.replace(/<pre>/gi, '<pre style="color: #000000; font-family: \'Consolas\', \'Monaco\', \'Courier New\', monospace; background-color: #f5f5f5; padding: 6pt; margin: 6pt 0;">');
      
      // High-quality content with scoped modern professional font (only for PDF container)
      const simpleContent = `
        <style>
          .pdf-content-container * {
            font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif !important;
            color: #000000 !important;
          }
        </style>
        <div class="pdf-content-container" style="font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif; font-size: 12pt; line-height: 1.5; color: #000000; text-rendering: optimizeLegibility;">
          <h1 style="font-size: 18pt; color: #000000; margin-bottom: 12pt; text-align: center; font-weight: bold; font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;">José Joaquín Álvarez Muñoz</h1>
          <h2 style="font-size: 14pt; color: #000000; margin: 12pt 0 6pt 0; font-weight: bold; font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;">Professional CV</h2>
          <hr style="margin: 12pt 0; border: 0.5pt solid #000000;">
          <div style="font-size: 11pt; color: #000000; line-height: 1.4; font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;">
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
      
      // Proper margins to prevent text truncation on all sides
      const marginTuple: [number, number, number, number] = [20, 20, 20, 15]; // [top, right, bottom, left] in mm - sufficient space on all sides
      const pdfOptions = {
        margin: marginTuple,
        filename: fileName,
        image: { 
          type: 'png' as const, 
          quality: 1.0 
        },
        html2canvas: { 
          scale: 3, // Higher scale for better text quality
          logging: false, // Disable logging for cleaner output
          allowTaint: true,
          useCORS: true,
          letterRendering: true, // Better text rendering
          dpi: 300, // High DPI
          backgroundColor: '#ffffff'
        },
        jsPDF: { 
          unit: 'mm', 
          format: 'a4', 
          orientation: 'portrait' as const,
          compress: false // No compression for better quality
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
      margin: [20, 18, 20, 18], // Increased margins to prevent truncation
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
      margin: [25, 20, 25, 20], // Increased margins to prevent truncation
      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait',
        compress: true
      }
    };
  }


}