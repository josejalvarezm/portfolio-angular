import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule } from '@clr/angular';
import { HttpClient } from '@angular/common/http';
import { Observable, Subscription } from 'rxjs';
import { CvService, CVData, MarkdownCVResponse } from '../../services/cv.service';
import { PdfGeneratorService } from '../../services/pdf-generator.service';
import { marked } from 'marked';
import { environment } from '../../../environments/environment';
import {
  ClarityIcons,
  downloadIcon,
  printerIcon,
  fileIcon,
  worldIcon,
  fileZipIcon,
  fileGroupIcon,
  infoCircleIcon,
  refreshIcon,
  infoStandardIcon,
  certificateIcon,
  viewListIcon
} from '@cds/core/icon';

// Register the icons
ClarityIcons.addIcons(
  downloadIcon,
  printerIcon,
  fileIcon,
  worldIcon,
  fileZipIcon,
  fileGroupIcon,
  infoCircleIcon,
  refreshIcon,
  infoStandardIcon,
  certificateIcon,
  viewListIcon
);

@Component({
  selector: 'app-compact-cv',
  standalone: true,
  imports: [CommonModule, ClarityModule],
  templateUrl: './compact-cv.component.html',
  styleUrl: './compact-cv.component.css'
})
export class CompactCvComponent implements OnInit, OnDestroy {
  markdownContent = '';
  htmlContent = '';
  isLoading = false;
  error = '';
  cvId = 1; // Default CV ID, can be changed using setCvId() method
  cvMetadata: MarkdownCVResponse | null = null; // Store CV metadata for dynamic filenames

  private subscription?: Subscription;

  constructor(
    private cvService: CvService,
    private http: HttpClient,
    private pdfGenerator: PdfGeneratorService
  ) { }

  ngOnInit(): void {
    this.loadMarkdownContent();
  }

  loadMarkdownContent(): void {
    this.isLoading = true;
    this.error = '';

    // Clean up previous subscription
    if (this.subscription) {
      this.subscription.unsubscribe();
    }

    // Trigger the service to load markdown content with proper fallback chain
    this.cvService.loadMarkdownCV(this.cvId);

    // Subscribe to the markdown content observable
    this.subscription = this.cvService.getMarkdownCV().subscribe({
      next: async (response) => {
        if (response) {
          this.cvMetadata = response;
          this.markdownContent = response.content;
          this.htmlContent = await marked(this.markdownContent);
          this.error = '';
        } else {
          this.error = 'CV content not available';
          this.markdownContent = 'CV not available';
          this.htmlContent = await marked(this.markdownContent);
        }
        this.isLoading = false;
      },
      error: async (error) => {
        console.error('Error loading CV content:', error);
        this.error = 'Failed to load CV content. Please try again later.';

        // Use fallback content to ensure something is displayed
        this.markdownContent = 'CV not available';
        this.htmlContent = await marked(this.markdownContent);
        this.isLoading = false;
      }
    });
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  downloadMarkdownCV(): void {
    // Export the markdown content
    if (!this.markdownContent) {
      return;
    }

    // Use dynamic filename from API response or fallback to default
    const fileName = this.cvMetadata?.file_name || 'Jose_Joaquin_Alvarez_Munoz_Extended_CV.md';
    const blob = new Blob([this.markdownContent], { type: 'text/markdown;charset=utf-8' });
    this.downloadFile(blob, fileName);
  }

  downloadTextCV(): void {
    // Export the markdown content as plain text
    if (!this.markdownContent) {
      return;
    }

    // Use dynamic filename from API response or fallback to default
    const fileName = this.cvMetadata?.file_name?.replace('.md', '.txt') || 'Jose_Joaquin_Alvarez_Munoz_Extended_CV.txt';
    const blob = new Blob([this.markdownContent], { type: 'text/plain;charset=utf-8' });
    this.downloadFile(blob, fileName);
  }

  openMarkdownViewer(): void {
    // Open the markdown content in a new window for viewing/printing
    if (!this.markdownContent) {
      return;
    }

    const printWindow = window.open('', '_blank', 'width=800,height=600,scrollbars=yes,toolbar=yes,menubar=yes');

    if (printWindow) {
      const title = this.cvMetadata?.cv_name || 'Jose Joaquin Alvarez Muñoz - Extended CV';
      const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <style>
        body { font-family: 'Courier New', monospace; margin: 40px; line-height: 1.6; white-space: pre-wrap; }
        .controls { text-align: center; margin: 20px 0; padding: 15px; background: #f5f5f5; border: 1px solid #ddd; }
        .btn { background: #007cbb; color: white; padding: 10px 20px; border: none; border-radius: 4px; cursor: pointer; margin: 0 10px; }
        .btn:hover { background: #005c8a; }
        @media print { .controls { display: none; } }
    </style>
</head>
<body>
    <div class="controls">
        <button class="btn" onclick="window.print()">🖨️ Print</button>
        <button class="btn" onclick="window.close()">✕ Close</button>
    </div>
    <div class="content">${this.markdownContent}</div>
</body>
</html>`;

      printWindow.document.open();
      printWindow.document.write(htmlContent);
      printWindow.document.title = title;
      printWindow.document.close();

      printWindow.addEventListener('load', () => {
        printWindow.focus();
      });
    }
  }

  getCVData(): Observable<CVData> {
    return this.cvService.getCVData();
  }

  // Method to set a different CV ID and reload content
  setCvId(cvId: number): void {
    this.cvId = cvId;
    this.loadMarkdownContent();
  }

  // Method to refresh the current CV content
  refreshCV(): void {
    this.loadMarkdownContent();
  }

  getCurrentDate(): string {
    return new Date().toLocaleDateString('en-GB');
  }

  downloadCompactPDF(): void {
    // Downloads the executive CV PDF from assets (NOT generated from preview content)
    // This provides recruiters with the professional PDF format
    this.downloadFullCV('executive');
  }

  async downloadFullCV(type: 'executive' | 'extended'): Promise<void> {
    if (!this.htmlContent || this.isLoading) {
      if (environment.debug?.enableApiLogging) {
        console.warn('No content available for PDF generation');
      }
      return;
    }

    try {
      // Use the PDF generator with tight spacing for both executive and extended
      const options = type === 'executive'
        ? this.pdfGenerator.getExecutiveOptions()
        : this.pdfGenerator.getExtendedOptions();

      await this.pdfGenerator.generatePdf(this.htmlContent, options.filename, options);
      if (environment.debug?.enableApiLogging) {
        console.log(`${type} CV PDF generated successfully`);
      }
    } catch (error) {
      if (environment.debug?.enableApiLogging) {
        console.error(`Error generating ${type} PDF:`, error);
      }
      // Fallback to the original service method if PDF generation fails  
      this.cvService.downloadPdfCV(type);
    }
  }

  // Helper method to download files
  private downloadFile(blob: Blob, filename: string): void {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  }

  /**
   * Generate and download PDF from the rendered markdown content
   */
  async downloadGeneratedPDF(): Promise<void> {
    if (!this.htmlContent || this.isLoading) {
      console.warn('No content available for PDF generation');
      return;
    }

    try {
      // Show loading state
      this.isLoading = true;

      // Generate filename based on CV metadata
      const fileName = this.cvMetadata?.file_name?.replace('.md', '.pdf') ||
        'Jose_Joaquin_Alvarez_Munoz_CV.pdf';

      // Get executive PDF options for professional formatting
      const pdfOptions = this.pdfGenerator.getExecutiveOptions(fileName);

      // Generate PDF from the rendered HTML content
      await this.pdfGenerator.generatePdf(this.htmlContent, fileName, pdfOptions);

    } catch (error) {
      console.error('Error generating PDF:', error);
      this.error = 'Failed to generate PDF. Please try again.';
    } finally {
      this.isLoading = false;
    }
  }

  /**
   * Generate and download extended PDF from the rendered markdown content
   */
  async downloadGeneratedExtendedPDF(): Promise<void> {
    if (!this.htmlContent || this.isLoading) {
      console.warn('No content available for PDF generation');
      return;
    }

    try {
      // Show loading state
      this.isLoading = true;

      // Generate filename for extended version
      const fileName = this.cvMetadata?.file_name?.replace('.md', '_Extended.pdf') ||
        'Jose_Joaquin_Alvarez_Munoz_Extended_CV.pdf';

      // Get extended PDF options for detailed formatting
      const pdfOptions = this.pdfGenerator.getExtendedOptions(fileName);

      // Generate PDF from the rendered HTML content
      await this.pdfGenerator.generatePdf(this.htmlContent, fileName, pdfOptions);

    } catch (error) {
      console.error('Error generating extended PDF:', error);
      this.error = 'Failed to generate extended PDF. Please try again.';
    } finally {
      this.isLoading = false;
    }
  }
}
