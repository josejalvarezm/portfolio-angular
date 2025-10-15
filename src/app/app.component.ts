import { Component, OnInit, OnDestroy } from '@angular/core';
import { ClarityModule, ClrIconModule } from '@clr/angular';
import { RouterModule, Router, NavigationEnd, NavigationStart } from '@angular/router';
import { CommonModule } from '@angular/common';
import { map } from 'rxjs/operators';
import { CvApiService } from './services/cv-api.service';
import { CvService } from './services/cv.service';
import { PdfGeneratorService } from './services/pdf-generator.service';
import { Subscription } from 'rxjs';
import {
  ClarityIcons,
  userIcon,
  cogIcon,
  homeIcon,
  vmBugIcon,
  sunIcon,
  moonIcon,
  codeIcon,
  briefcaseIcon,
  bookIcon,
  envelopeIcon,
  printerIcon,
  phoneHandsetIcon,
  networkGlobeIcon,
  clockIcon,
  mapMarkerIcon,
  barsIcon,
  downloadIcon,
  infoCircleIcon,
  // Add missing icons used in development-story component
  calendarIcon,
  applicationIcon,
  boltIcon,
  successStandardIcon,
  barChartIcon,
  warningStandardIcon,
  dashboardIcon,
  // Add new icons for CV dropdown
  fileGroupIcon,
  angleIcon,
  chatBubbleIcon
} from '@cds/core/icon';
import {ThemeToggleComponent} from './shared/theme-toggle/theme-toggle.component';

// Register the icons
ClarityIcons.addIcons(
  userIcon,
  cogIcon,
  homeIcon,
  vmBugIcon,
  sunIcon,
  moonIcon,
  codeIcon,
  briefcaseIcon,
  bookIcon,
  envelopeIcon,
  printerIcon,
  phoneHandsetIcon,
  networkGlobeIcon,
  clockIcon,
  mapMarkerIcon,
  barsIcon,
  downloadIcon,
  infoCircleIcon,
  // Register missing icons
  calendarIcon,
  applicationIcon,
  boltIcon,
  successStandardIcon,
  barChartIcon,
  warningStandardIcon,
  dashboardIcon,
  // Add new icons for CV dropdown
  fileGroupIcon,
  angleIcon,
  chatBubbleIcon
);

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ClarityModule, RouterModule, CommonModule, ClrIconModule, ThemeToggleComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'Jose Joaquín Álvarez Muñoz - CV';
  isDarkTheme = false;
  private themeObserver?: MutationObserver;
  private loadingSubscription?: Subscription;
  isRouteLoading = false;
  isApiLoading = false;
  isPdfGenerating = false;
  isNavCollapsed = false;
  isMobile = false;

  constructor(
    private router: Router, 
    private cvApiService: CvApiService,
    private cvService: CvService,
    private pdfGenerator: PdfGeneratorService
  ) {
    // Initialize navigation state based on screen size
    this.checkScreenSize();
    // Listen for window resize events
    window.addEventListener('resize', () => this.checkScreenSize());
  }

  ngOnInit() {
    // Initialize theme from body attribute
    this.syncThemeFromBody();
    this.themeObserver = new MutationObserver(() => this.syncThemeFromBody());
    this.themeObserver.observe(document.body, { attributes: true, attributeFilter: ['cds-theme'] });

    // Subscribe to API loading states
    this.loadingSubscription = this.cvApiService.loadingStates$.pipe(
      map(states => Object.values(states).some(state => state.isLoading))
    ).subscribe(isLoading => {
      this.isApiLoading = isLoading;
    });

    // Listen for router events to show loading during navigation
    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        this.isRouteLoading = true;
      } else if (event instanceof NavigationEnd) {
        // Small delay to let component initialize
        setTimeout(() => {
          this.isRouteLoading = false;
        }, 150);
        
        // Scroll to top on route change
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      }
    });
  }
  ngOnDestroy() {
    if (this.themeObserver) {
      this.themeObserver.disconnect();
    }
    if (this.loadingSubscription) {
      this.loadingSubscription.unsubscribe();
    }
  }

  private syncThemeFromBody() {
    const theme = document.body.getAttribute('cds-theme');
    this.isDarkTheme = theme === 'dark';
  }

  toggleTheme() {
    this.isDarkTheme = !this.isDarkTheme;
    document.body.setAttribute('cds-theme', this.isDarkTheme ? 'dark' : 'light');
  }
  
  toggleVerticalNav() {
    this.isNavCollapsed = !this.isNavCollapsed;

    // Prevent body scroll when navigation is open on mobile
    if (this.isMobile) {
      if (!this.isNavCollapsed) {
        document.body.classList.add('nav-open');
      } else {
        document.body.classList.remove('nav-open');
      }
    }
  }

  onNavCollapsedChange(collapsed: boolean) {
    this.isNavCollapsed = collapsed;

    // Handle mobile-specific behavior when nav is collapsed/expanded
    if (this.isMobile) {
      if (!collapsed) {
        // Navigation opened on mobile
        document.body.classList.add('nav-open');
      } else {
        // Navigation collapsed on mobile - show hamburger again
        document.body.classList.remove('nav-open');
      }
    }
  }
  checkScreenSize() {
    const isMobileScreen = window.innerWidth <= 768;
    this.isMobile = isMobileScreen;
    // On mobile, start with navigation collapsed
    // On desktop, start with navigation expanded    this.isNavCollapsed = isMobileScreen;

    // Remove body scroll lock when switching to desktop
    if (!isMobileScreen) {
      document.body.classList.remove('nav-open');
    }
  }

  closeNavOnMobile() {
    if (this.isMobile) {
      this.isNavCollapsed = true;
      document.body.classList.remove('nav-open');
    }
  }

  printCV() {
    window.print();
  }

  // Method to handle CV selection change
  onCVSelectionChange(event: Event): void {
    const target = event.target as HTMLSelectElement | null;
    if (target && target.value) {
      const value = target.value;
      
      if (value === 'executive-generated') {
        this.generatePDFFromAPI('executive');
      } else if (value === 'extended-generated') {
        this.generatePDFFromAPI('extended');
      } else {
        this.downloadCV(value as 'executive' | 'extended');
      }
      
      // Reset the select to show "Download CV" again
      target.value = '';
    }
  }

  // Method to download CV (executive or extended)
  private downloadCV(type: 'executive' | 'extended' = 'executive'): void {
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

  // Method to generate PDF from API content with proper loading states
  async generatePDFFromAPI(type: 'executive' | 'extended' = 'executive'): Promise<void> {
    try {
      this.isPdfGenerating = true;
      console.log('🚀 Starting PDF generation from API...');
      
      // First, trigger the API call and wait for the response
      this.cvService.loadMarkdownCV(1); // Trigger the API call
      
      // Create a promise that waits for the API response
      const cvContent = await new Promise<any>((resolve, reject) => {
        const subscription = this.cvService.getMarkdownCV().subscribe({
          next: (response) => {
            if (response && response.content) {
              console.log('✅ CV content received, length:', response.content.length);
              subscription.unsubscribe();
              resolve(response);
            } else if (response === null) {
              // Still loading, wait for next emission
              console.log('⏳ Still waiting for API response...');
            } else {
              // Empty response after API call completed
              subscription.unsubscribe();
              reject(new Error('No CV content available from API'));
            }
          },
          error: (apiError) => {
            console.error('❌ API error:', apiError);
            subscription.unsubscribe();
            reject(apiError);
          }
        });
        
        // Timeout after 10 seconds
        setTimeout(() => {
          subscription.unsubscribe();
          reject(new Error('API request timeout - please try again'));
        }, 10000);
      });

      // Now we have the content, proceed with PDF generation
      if (cvContent && cvContent.content) {
        console.log('🔄 Converting markdown to HTML...');
        
        // Convert markdown to HTML
        const marked = await import('marked');
        const htmlContent = await marked.marked(cvContent.content);

        // Generate filename based on type and CV metadata
        const fileName = type === 'executive'
          ? cvContent.file_name?.replace('.md', '_Executive.pdf') || 'Jose_Joaquin_Alvarez_Munoz_Executive_CV.pdf'
          : cvContent.file_name?.replace('.md', '_Extended.pdf') || 'Jose_Joaquin_Alvarez_Munoz_Extended_CV.pdf';

        console.log('📄 Generating PDF with filename:', fileName);

        // Generate PDF
        await this.pdfGenerator.generatePdf(htmlContent, fileName);
        
        console.log('✅ PDF generated successfully:', fileName);
      } else {
        throw new Error('Invalid CV content received from API');
      }
      
    } catch (error) {
      console.error('❌ PDF generation error:', error);
      // Show a brief, non-intrusive error message
      console.error('PDF generation failed. Please check console for details.');
    } finally {
      this.isPdfGenerating = false;
    }
  }
}
