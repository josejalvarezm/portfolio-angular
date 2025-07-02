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
      const response = await this.http.get('assets/docs/jose_alvarez_cv.md', { responseType: 'text' }).toPromise();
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
    this.cvService.downloadTextCV();
  }

  downloadHtmlCV(): void {
    this.cvService.downloadHtmlCV();
  }

  openPrintableCV(): void {
    this.cvService.openPrintableCV();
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
      ? 'Jose Joaquin Alvarez Munoz - Executive CV.VJ.pdf'
      : 'Jose Joaquin Alvarez Munoz - Extended CV.VJ.pdf';

    const filePath = type === 'executive'
      ? 'assets/docs/ExecutiveCV/Jose Joaquin Alvarez Munoz - Executive CV.VJ.pdf'
      : 'assets/docs/ExtendedCV/Jose Joaquin Alvarez Munoz - Extended CV.VJ.pdf';

    const link = document.createElement('a');
    link.href = filePath;
    link.download = fileName;
    link.click();
  }
}
