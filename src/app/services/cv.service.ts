import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, of } from 'rxjs';
import { map, switchMap, catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { CvTemplateService } from './cv-template.service';

export interface MarkdownCVResponse {
  id: number;
  cv_id: number;
  cv_name: string;
  file_name: string;
  content: string;
  file_size: number;
  created_at: string;
  updated_at: string;
  mime_type: string;
}

export interface CVData {
  personalInfo: {
    name: string;
    title: string;
    email: string;
    portfolio?: string; // Add portfolio field
    phone: string;
    location: string;
    linkedin: string;
    workAuth: string;
    preference: string;
    address: string;
    availability: string;
  };
  summary: string;
  keyAchievements: string[];
  aiCaseStudy?: {
    title: string;
    period: string;
    liveUrl: string;
    description: string;
    results: string[];
    technicalImplementation: string[];
    businessImpact: string[];
    conclusion: string;
  };
  professionalDifferentiators: string[];
  coreSkills: {
    primary: { name: string; experience: string; level: string }[];
    modernPractices: string[];
    frontend: string[];
    backend: string[];
    databasePerformance: string[];
    cloudDevOps: string[];
    continuousInnovation: {
      description: string;
      technologies: string[];
    };
  };
  experience: {
    company: string;
    location: string;
    period: string;
    role: string;
    reporting?: string;
    description: string;
    highlights: string[];
    technologies: string;
  }[];
  education: {
    institution: string;
    degree: string;
    location: string;
    focusAreas: string[];
    description: string;
  };
  technicalAchievements: {
    title: string;
    description: string;
  }[];
}

@Injectable({
  providedIn: 'root'
})
export class CvService {
  private cvDataUrl = 'assets/data/cv-data.json';

  // Markdown CV management
  private markdownContentSubject = new BehaviorSubject<MarkdownCVResponse | null>(null);
  public markdownContent$ = this.markdownContentSubject.asObservable();

  // Environment-based configuration following contact.service.ts pattern
  private readonly apiUrl = environment.apiUrl;
  private readonly enableFallback = environment.enableApiFallback;

  // Inject CvTemplateService for HTML generation (SOLID: SRP extraction)
  private readonly templateService = inject(CvTemplateService);

  constructor(
    private http: HttpClient
  ) { }

  getCVData(): Observable<CVData> {
    return this.http.get<CVData>(this.cvDataUrl);
  }

  generateTextCV(): Observable<string> {
    return this.getCVData().pipe(
      map(cv => {
        const currentDate = new Date().toLocaleDateString('en-GB', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });

        return `===============================================================================
                            ${cv.personalInfo.name.toUpperCase()}
                         ${cv.personalInfo.title}
===============================================================================

CONTACT INFORMATION
-------------------
Email:      ${cv.personalInfo.email}
Portfolio:  ${cv.personalInfo.portfolio}
Location:   ${cv.personalInfo.location}
LinkedIn:   ${cv.personalInfo.linkedin}
Work Auth:  ${cv.personalInfo.workAuth}
Preference: ${cv.personalInfo.preference}

PROFESSIONAL SUMMARY
--------------------
${cv.summary}

KEY ACHIEVEMENTS
----------------
${cv.keyAchievements.map(achievement => `• ${achievement}`).join('\n')}

CORE TECHNICAL SKILLS
----------------------
Primary Stack:
${cv.coreSkills.primary.map(skill => `• ${skill.name} (${skill.experience})`).join('\n')}

Modern Development Practices:
${cv.coreSkills.modernPractices.map(skill => `• ${skill}`).join(', ')}

Frontend Development:
${cv.coreSkills.frontend.map(skill => `• ${skill}`).join(', ')}

Backend Development:
${cv.coreSkills.backend.map(skill => `• ${skill}`).join(', ')}

Database & Performance:
${cv.coreSkills.databasePerformance.map(skill => `• ${skill}`).join(', ')}

Cloud & DevOps:
${cv.coreSkills.cloudDevOps.map(skill => `• ${skill}`).join(', ')}

Continuous Innovation:
${cv.coreSkills.continuousInnovation.description}
${cv.coreSkills.continuousInnovation.technologies.map(skill => `• ${skill}`).join('\n')}

PROFESSIONAL EXPERIENCE
========================

${cv.experience.map(exp => `
${exp.company.toUpperCase()} - ${exp.location}                     ${exp.period}
${exp.role}
${exp.reporting ? exp.reporting + '\n' : ''}
${exp.description}

${exp.highlights.map(highlight => `• ${highlight}`).join('\n')}

Technologies: ${exp.technologies}
`).join('\n')}

EDUCATION
=========
${cv.education.institution} - ${cv.education.location}
${cv.education.degree}
Focus Areas: ${cv.education.focusAreas.join(', ')}

${cv.education.description}

TECHNICAL ACHIEVEMENTS
======================
${cv.technicalAchievements.map(achievement => `• ${achievement.title}: ${achievement.description}`).join('\n')}

PROFESSIONAL DIFFERENTIATORS
-----------------------------
${cv.professionalDifferentiators.map(diff => `• ${diff}`).join('\n')}

AI-AUGMENTED DEVELOPMENT CASE STUDY
-----------------------------------
${cv.aiCaseStudy?.title || 'AI-Augmented Development Case Study'}
${cv.aiCaseStudy?.period || ''} | Live Production: ${cv.aiCaseStudy?.liveUrl || ''}

${cv.aiCaseStudy?.description || ''}

Measurable Results:
${cv.aiCaseStudy?.results.map(result => `• ${result}`).join('\n') || ''}

Technical Implementation:
${cv.aiCaseStudy?.technicalImplementation.map(tech => `• ${tech}`).join('\n') || ''}

Business Impact:
${cv.aiCaseStudy?.businessImpact.map(impact => `• ${impact}`).join('\n') || ''}

${cv.aiCaseStudy?.conclusion || ''}

AVAILABILITY
============
Immediately

===============================================================================
                           Generated from CV Website Project
                                  ${currentDate}
===============================================================================`;
      })
    );
  }

  downloadTextCV(): void {
    this.generateTextCV().subscribe(cvText => {
      const blob = new Blob([cvText], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'CV_Jose_Joaquin_Alvarez_Munoz_Compact.txt';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    });
  }

  /**
   * Generate HTML CV document
   * Delegates to CvTemplateService for HTML generation (SOLID: SRP)
   */
  generateHtmlCV(): Observable<string> {
    return this.getCVData().pipe(
      map(cv => {
        const currentDate = new Date().toLocaleDateString('en-GB', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });

        return this.templateService.generateFullHtml(cv, currentDate);
      })
    );
  }

  downloadHtmlCV(): void {
    this.generateHtmlCV().subscribe(htmlContent => {
      const blob = new Blob([htmlContent], { type: 'text/html' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'CV_Jose_Joaquin_Alvarez_Munoz.html';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    });
  }
  openPrintableCV(): void {
    this.generateHtmlCV().subscribe(htmlContent => {
      const printWindow = window.open('', '_blank', 'width=800,height=600,scrollbars=yes,toolbar=yes,menubar=yes');

      if (printWindow) {
        printWindow.document.open();
        printWindow.document.write(htmlContent);
        printWindow.document.title = 'Jose Joaquin Alvarez Muñoz - CV (PDF Optimized)';
        printWindow.document.close();

        // Wait for content to fully load before focusing
        printWindow.addEventListener('load', () => {
          // Set document properties for better PDF generation
          printWindow.document.documentElement.setAttribute('lang', 'en');

          // Inject additional PDF optimization styles
          const style = printWindow.document.createElement('style');
          style.textContent = `
          /* Enhanced PDF text preservation */
          * {
            -webkit-transform: translateZ(0) !important;
            transform: translateZ(0) !important;
            will-change: auto !important;
            font-display: block !important;
            text-rendering: optimizeLegibility !important;
            -webkit-font-feature-settings: "kern" 1 !important;
            font-feature-settings: "kern" 1 !important;
          }

          body {
            -webkit-font-smoothing: subpixel-antialiased !important;
            -moz-osx-font-smoothing: auto !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            color-adjust: exact !important;
          }
        `;
          printWindow.document.head.appendChild(style);

          // Ensure text selection is enabled for all content
          const allElements = printWindow.document.querySelectorAll('*');
          allElements.forEach(element => {
            (element as HTMLElement).style.userSelect = 'text';
            (element as HTMLElement).style.webkitUserSelect = 'text';
          });

          // Focus the window for user interaction
          printWindow.focus();

        });
      }
    });
  }

  generatePDFOptimizedCV(): void {
    this.generateHtmlCV().subscribe(baseHtmlContent => {
      const htmlContent = baseHtmlContent
        // Enhance existing font smoothing for better PDF text rendering
        .replace(
          '-webkit-font-smoothing: antialiased;',
          `-webkit-font-smoothing: subpixel-antialiased !important;
           text-rendering: optimizeLegibility !important;
           -webkit-font-feature-settings: "kern", "liga" !important;
           font-feature-settings: "kern", "liga" !important;`
        )
        .replace(
          '-moz-osx-font-smoothing: grayscale;',
          `-moz-osx-font-smoothing: auto !important;
           font-synthesis: weight style !important;
           font-display: block !important;`
        )
        // Add critical PDF text preservation CSS
        .replace(
          '/* Global text selection for all elements */',
          `/* Enhanced PDF text preservation */
          * {
              /* Prevent text-to-image conversion in PDF */
              -webkit-transform: translateZ(0) !important;
              transform: translateZ(0) !important;
              will-change: auto !important;
              /* Force proper text layer rendering */
              text-rendering: optimizeLegibility !important;
              -webkit-font-feature-settings: "kern" 1 !important;
              font-feature-settings: "kern" 1 !important;
          }

          /* Ensure body uses optimal PDF settings */
          body {
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
              color-adjust: exact !important;
          }

          /* Global text selection for all elements */`
        )
        // Make contact links clickable in PDF
        .replace(
          '<span class="contact-label">Email:</span> <span>${cv.personalInfo.email}</span>',
          '<span class="contact-label">Email:</span> <a href="mailto:${cv.personalInfo.email}" class="contact-link">${cv.personalInfo.email}</a>'
        )
        .replace(
          '<span class="contact-label">Portfolio:</span> <span>${cv.personalInfo.portfolio || \'{YOUR_DOMAIN}\'}</span>',
          '<span class="contact-label">Portfolio:</span> <a href="https://{YOUR_DOMAIN}" target="_blank" rel="noopener noreferrer" class="contact-link">{YOUR_DOMAIN}</a> (interactive CV website)'
        )
        .replace(
          '<span class="contact-label">LinkedIn:</span> <span>${cv.personalInfo.linkedin.replace(\'https://www.linkedin.com/in/\', \'\')}</span>',
          '<span class="contact-label">LinkedIn:</span> <a href="${cv.personalInfo.linkedin}" target="_blank" rel="noopener noreferrer" class="contact-link">${cv.personalInfo.linkedin.replace(\'https://www.linkedin.com/in/\', \'\')}</a>'
        );

      // Download PDF-optimized HTML
      const blob = new Blob([htmlContent], { type: 'text/html' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'CV_Jose_Joaquin_Alvarez_Munoz_PDF_Optimized.html';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    });
  }

  // Method to download full CV PDFs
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

  /**
   * Load markdown CV content for the specified CV ID with proper fallback chain
   * @param cvId The ID of the CV to fetch
   */
  loadMarkdownCV(cvId: number): void {
    if (environment.debug?.enableApiLogging) {
      console.log(`📋 CvService: Starting markdown CV load for ID: ${cvId}`);
    }

    // Try API first, then fallback to local file, then fallback content
    this.loadMarkdownFromApi(cvId).pipe(
      switchMap(apiContent => {
        if (apiContent) {
          if (environment.debug?.enableApiLogging) {
            console.log('✅ CvService: Successfully loaded markdown from API');
          }
          return of(apiContent);
        }
        console.warn('⚠️ CvService: API loading failed, falling back to local file');
        return this.loadMarkdownFromFile();
      }),
      switchMap(fileContent => {
        if (fileContent) {
          if (environment.debug?.enableApiLogging) {
            console.log('✅ CvService: Successfully loaded markdown from file');
          }
          return of(fileContent);
        }
        console.warn('⚠️ CvService: File loading failed, using fallback content');
        return of(this.createFallbackMarkdownContent());
      }),
      catchError(error => {
        console.error('🚨 CvService: All markdown loading methods failed:', error);
        return of(this.createFallbackMarkdownContent());
      })
    ).subscribe({
      next: (content) => {
        this.markdownContentSubject.next(content);
        if (environment.debug?.enableApiLogging) {
          console.log('✅ CvService: Markdown content loaded successfully:', content.cv_name);
        }
      },
      error: (error) => {
        console.error('🚨 CvService: Critical error in loadMarkdownCV:', error);
        this.markdownContentSubject.next(this.createFallbackMarkdownContent());
      }
    });
  }

  private loadMarkdownFromApi(cvId: number): Observable<MarkdownCVResponse | null> {
    const apiUrl = `${this.apiUrl}/api/cvs/${cvId}/markdown`;

    if (environment.debug?.enableApiLogging) {
      console.log(`🔄 CvService: Loading markdown CV ${cvId} from API:`, apiUrl);
    }

    return this.http.get<MarkdownCVResponse>(apiUrl).pipe(
      catchError(error => {
        console.warn('❌ CvService: API markdown loading failed:', error);
        if (!this.enableFallback) {
          console.error('🚨 CvService: Fallback disabled, API failure is critical');
        }
        return of(null);
      })
    );
  }

  private loadMarkdownFromFile(): Observable<MarkdownCVResponse | null> {
    const filePath = 'assets/docs/Jose Joaquin Alvarez Munoz - Extended CV.md';

    if (environment.debug?.enableApiLogging) {
      console.log('📄 CvService: Falling back to local markdown file:', filePath);
    }

    return this.http.get(filePath, { responseType: 'text' }).pipe(
      map(content => ({
        id: 0,
        cv_id: 1,
        cv_name: 'Jose Joaquín Álvarez Muñoz - Extended CV (Offline)',
        file_name: 'Jose_Joaquin_Alvarez_Munoz_Extended_CV.md',
        content: content,
        file_size: content.length,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        mime_type: 'text/markdown'
      } as MarkdownCVResponse)),
      catchError(error => {
        console.warn('❌ CvService: File markdown loading failed:', error);
        return of(null);
      })
    );
  }

  private createFallbackMarkdownContent(): MarkdownCVResponse {
    return {
      id: 0,
      cv_id: 1,
      cv_name: 'CV Content Unavailable',
      file_name: 'cv_unavailable.md',
      content: '# CV Content Unavailable\n\nSorry, the CV content could not be loaded at this time. Please try again later or contact the administrator.',
      file_size: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      mime_type: 'text/markdown'
    };
  }

  /**
   * Get the current markdown CV content
   * @returns Observable containing the current markdown CV response
   */
  getMarkdownCV(): Observable<MarkdownCVResponse | null> {
    return this.markdownContent$;
  }

  /**
   * Convenience method to get just the markdown content as a string
   * @returns Observable containing only the markdown content string
   */
  getMarkdownContent(): Observable<string> {
    return this.markdownContent$.pipe(
      map(response => response?.content || 'CV not available')
    );
  }

  /**
   * Manually refresh markdown CV data (useful for retry scenarios)
   * @param cvId The ID of the CV to refresh
   */
  refreshMarkdownCV(cvId: number): void {
    this.loadMarkdownCV(cvId);
  }

  /**
   * Check if data is loaded from API or fallback content
   */
  isMarkdownFromApi(): Observable<boolean> {
    return this.markdownContent$.pipe(
      map(content => {
        if (!content) return false;
        // API content will have proper ID and timestamps, fallback will have id: 0
        return content.id > 0;
      })
    );
  }

  /**
   * Get data source information for debugging
   */
  getMarkdownDataSource(): Observable<'api' | 'file' | 'fallback' | 'unknown'> {
    return this.markdownContent$.pipe(
      map(content => {
        if (!content) return 'unknown';
        if (content.id > 0) return 'api';
        if (content.cv_name.includes('(Offline)')) return 'file';
        return 'fallback';
      })
    );
  }

  /**
   * Download CV as PDF from Cloudflare Workers API
   * Follows established service pattern with fallback to local assets
   */
  downloadPdfCV(type: 'executive' | 'extended' = 'executive'): void {
    const cvId = 1; // CV ID in the database
    const template = type === 'executive' ? 'executive' : 'default';

    const fileName = type === 'executive'
      ? 'Jose Joaquin Alvarez Munoz - Executive CV.pdf'
      : 'Jose Joaquin Alvarez Munoz - Extended CV.pdf';

    // Try API first, then fallback to local assets
    if (this.apiUrl && this.enableFallback) {
      this.downloadPdfFromApi(cvId, template, fileName, type);
    } else {
      this.downloadPdfFromAssets(type, fileName);
    }
  }

  /**
   * Download PDF from Cloudflare Workers API
   */
  private downloadPdfFromApi(cvId: number, template: string, fileName: string, type: 'executive' | 'extended'): void {
    const apiUrl = `${this.apiUrl}/api/cvs/${cvId}/pdf?template=${template}`;

    console.log('🚀 CvService: Attempting PDF download from API:', apiUrl);

    // Create download link that calls the API
    const link = document.createElement('a');
    link.href = apiUrl;
    link.download = fileName;
    link.target = '_blank'; // Opens in new tab if download fails

    // Handle fallback if API fails
    link.onerror = () => {
      console.warn('⚠️ CvService: API download failed, falling back to local assets');
      this.downloadPdfFromAssets(type, fileName);
    };

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  /**
   * Fallback: Download PDF from local assets
   */
  private downloadPdfFromAssets(type: 'executive' | 'extended', fileName: string): void {
    const filePath = type === 'executive'
      ? 'assets/docs/ExecutiveCV/Jose Joaquin Alvarez Munoz - Executive CV.pdf'
      : 'assets/docs/ExtendedCV/Jose Joaquin Alvarez Munoz - Extended CV.pdf';

    console.log('📂 CvService: Downloading PDF from local assets:', filePath);

    const link = document.createElement('a');
    link.href = filePath;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
