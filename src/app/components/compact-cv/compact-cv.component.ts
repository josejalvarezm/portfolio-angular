import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule } from '@clr/angular';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CvService, CVData } from '../../services/cv.service';
import { marked } from 'marked';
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
export class CompactCvComponent implements OnInit {
  markdownContent: string = '';
  htmlContent: string = '';
  isLoading: boolean = false;
  error: string = '';

  constructor(private cvService: CvService, private http: HttpClient) {}

  ngOnInit(): void {
    this.loadMarkdownContent();
  }
  async loadMarkdownContent(): Promise<void> {
    this.isLoading = true;
    this.error = '';

    try {
      const response = await this.http.get('assets/docs/Jose Joaquin Alvarez Munoz - Extended CV.md', { responseType: 'text' }).toPromise();
      this.markdownContent = response || '';

      this.htmlContent = await marked(this.markdownContent);
    } catch (err) {
      this.error = 'Failed to load CV content. Please try again later.';
      console.error('❌ Error loading markdown:', err);
    } finally {
      this.isLoading = false;
    }
  }

  downloadTextCV(): void {
    // Export the actual markdown content as plain text
    if (!this.markdownContent) {
      console.error('No markdown content available for export');
      return;
    }
    
    const blob = new Blob([this.markdownContent], { type: 'text/plain;charset=utf-8' });
    this.downloadFile(blob, 'Jose_Joaquin_Alvarez_Munoz_Extended_CV.txt');
  }

  downloadHtmlCV(): void {
    // Export the rendered HTML content with proper styling
    if (!this.htmlContent) {
      console.error('No HTML content available for export');
      return;
    }

    const styledHtml = this.generateStyledHtml();
    const blob = new Blob([styledHtml], { type: 'text/html;charset=utf-8' });
    this.downloadFile(blob, 'Jose_Joaquin_Alvarez_Munoz_Extended_CV.html');
  }

  openPrintableCV(): void {
    // Open the markdown-based content in a print-optimized window
    if (!this.htmlContent) {
      console.error('No content available for printing');
      return;
    }

    const printWindow = window.open('', '_blank', 'width=800,height=600,scrollbars=yes,toolbar=yes,menubar=yes');
    
    if (printWindow) {
      const printableHtml = this.generatePrintableHtml();
      printWindow.document.open();
      printWindow.document.write(printableHtml);
      printWindow.document.title = 'Jose Joaquin Alvarez Muñoz - Extended CV (Print Version)';
      printWindow.document.close();

      // Wait for content to load before focusing
      printWindow.addEventListener('load', () => {
        printWindow.focus();
      });
    }
  }

  getCVData(): Observable<CVData> {
    return this.cvService.getCVData();
  }

  getCurrentDate(): string {
    return new Date().toLocaleDateString('en-GB');
  }

  downloadCompactPDF(): void {
    // Downloads the executive CV PDF from assets (NOT generated from preview content)
    // This provides recruiters with the professional PDF format
    this.downloadFullCV('executive');
  }

  downloadFullCV(type: 'executive' | 'extended'): void {
    const fileName = type === 'executive'
      ? 'Jose Joaquin Alvarez Munoz - Executive CV.pdf'
      : 'Jose Joaquin Alvarez Munoz - Extended CV.pdf';

    const filePath = type === 'executive'
      ? 'assets/docs/ExecutiveCV/Jose Joaquin Alvarez Munoz - Executive CV.pdf'
      : 'assets/docs/ExtendedCV/Jose Joaquin Alvarez Munoz - Extended CV.pdf';

    const link = document.createElement('a');
    link.href = filePath;
    link.download = fileName;
    link.click();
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

  // Generate styled HTML for download
  private generateStyledHtml(): string {
    const currentDate = new Date().toLocaleDateString('en-GB', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Jose Joaquin Alvarez Muñoz - Extended CV</title>
    <style>
        body {
            font-family: 'Arial', 'Helvetica', sans-serif;
            line-height: 1.6;
            margin: 40px;
            background: white;
            color: #333;
            font-size: 12pt;
        }
        
        h1, h2, h3, h4, h5, h6 {
            color: #007cbb;
            margin-top: 24px;
            margin-bottom: 12px;
        }
        
        h1 {
            border-bottom: 2px solid #007cbb;
            padding-bottom: 10px;
            font-size: 24pt;
        }
        
        h2 {
            font-size: 18pt;
            border-bottom: 1px solid #007cbb;
            padding-bottom: 5px;
        }
        
        h3 {
            font-size: 14pt;
        }
        
        ul, ol {
            margin: 10px 0;
            padding-left: 20px;
        }
        
        li {
            margin-bottom: 5px;
        }
        
        p {
            margin: 10px 0;
        }
        
        strong {
            color: #007cbb;
        }
        
        .footer {
            margin-top: 40px;
            padding-top: 20px;
            border-top: 1px solid #ddd;
            text-align: center;
            font-size: 10pt;
            color: #666;
        }
    </style>
</head>
<body>
    ${this.htmlContent}
    
    <div class="footer">
        Generated from {YOUR_DOMAIN} - ${currentDate}
    </div>
</body>
</html>`;
  }

  // Generate print-optimized HTML
  private generatePrintableHtml(): string {
    const currentDate = new Date().toLocaleDateString('en-GB', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Jose Joaquin Alvarez Muñoz - Extended CV (Print Version)</title>
    <style>
        @page {
            size: A4;
            margin: 0.75in;
        }
        
        @media print {
            body {
                margin: 0;
                -webkit-print-color-adjust: exact;
                color-adjust: exact;
            }
            
            .no-print {
                display: none !important;
            }
            
            h1, h2, h3 {
                page-break-after: avoid;
            }
            
            ul, ol, p {
                page-break-inside: avoid;
            }
        }
        
        body {
            font-family: 'Arial', 'Helvetica', sans-serif;
            line-height: 1.5;
            margin: 0;
            background: white;
            color: #000;
            font-size: 11pt;
        }
        
        h1, h2, h3, h4, h5, h6 {
            color: #000;
            margin-top: 20px;
            margin-bottom: 10px;
        }
        
        h1 {
            border-bottom: 2px solid #000;
            padding-bottom: 8px;
            font-size: 18pt;
            text-align: center;
        }
        
        h2 {
            font-size: 14pt;
            border-bottom: 1px solid #000;
            padding-bottom: 4px;
        }
        
        h3 {
            font-size: 12pt;
        }
        
        ul, ol {
            margin: 8px 0;
            padding-left: 18px;
        }
        
        li {
            margin-bottom: 3px;
        }
        
        p {
            margin: 8px 0;
        }
        
        strong {
            font-weight: bold;
        }
        
        .print-controls {
            text-align: center;
            margin: 20px 0;
            padding: 15px;
            background: #f5f5f5;
            border: 1px solid #ddd;
            border-radius: 5px;
        }
        
        .print-btn {
            background: #007cbb;
            color: white;
            padding: 10px 20px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            margin: 0 10px;
            font-size: 12pt;
        }
        
        .print-btn:hover {
            background: #005c8a;
        }
        
        .footer {
            margin-top: 30px;
            padding-top: 15px;
            border-top: 1px solid #ddd;
            text-align: center;
            font-size: 9pt;
            color: #666;
        }
    </style>
</head>
<body>
    <div class="print-controls no-print">
        <button class="print-btn" onclick="window.print()">🖨️ Print CV</button>
        <button class="print-btn" onclick="window.close()">✕ Close Window</button>
    </div>
    
    ${this.htmlContent}
    
    <div class="footer">
        Generated from {YOUR_DOMAIN} - ${currentDate}
    </div>
</body>
</html>`;
  }
}
