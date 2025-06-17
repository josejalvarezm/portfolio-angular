import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule } from '@clr/angular';
import { HttpClient } from '@angular/common/http';
import { CvService } from '../../services/cv.service';
import { marked } from 'marked';
import {
  ClarityIcons,
  downloadIcon,
  printerIcon,
  fileIcon,
  worldIcon
} from '@cds/core/icon';

// Register the icons
ClarityIcons.addIcons(
  downloadIcon,
  printerIcon,
  fileIcon,
  worldIcon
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
    
    console.log('🔄 Loading Markdown content...');
    
    try {
      const response = await this.http.get('assets/docs/jose_alvarez_cv.md', { responseType: 'text' }).toPromise();
      this.markdownContent = response || '';
      console.log('✅ Markdown loaded successfully:', this.markdownContent.substring(0, 100) + '...');
      
      this.htmlContent = await marked(this.markdownContent);
      console.log('✅ HTML converted successfully:', this.htmlContent.substring(0, 100) + '...');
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

  getCVData() {
    return this.cvService.getCVData();
  }

  getCurrentDate(): string {
    return new Date().toLocaleDateString('en-GB');
  }
}
