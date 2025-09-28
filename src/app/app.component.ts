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
  angleIcon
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
  angleIcon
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

  // Method to generate PDF from API content
  async generatePDFFromAPI(type: 'executive' | 'extended' = 'executive'): Promise<void> {
    try {
      console.log('🚀 Starting PDF generation from API...');
      
      // Load markdown content from API
      this.cvService.loadMarkdownCV(1); // Default CV ID

      // Subscribe to get the content
      const subscription = this.cvService.getMarkdownCV().subscribe({
        next: async (response) => {
          try {
            console.log('📥 Received API response:', response);
            
            if (response && response.content) {
              console.log('📝 Markdown content length:', response.content.length);
              
              // Convert markdown to HTML
              const marked = await import('marked');
              const htmlContent = await marked.marked(response.content);
              
              console.log('🔄 HTML content length:', htmlContent.length);
              console.log('🔍 HTML preview:', htmlContent.substring(0, 200) + '...');

              // Generate filename
              const fileName = type === 'executive'
                ? 'Jose_Joaquin_Alvarez_Munoz_Executive_CV.pdf'
                : 'Jose_Joaquin_Alvarez_Munoz_Extended_CV.pdf';

              console.log('📁 Generating PDF with filename:', fileName);

              // Generate PDF with simple approach
              await this.pdfGenerator.generatePdf(htmlContent, fileName);
              
              console.log('✅ PDF generation completed');
            } else {
              console.warn('⚠️ No content received from API');
              // Fallback to test content
              await this.pdfGenerator.generatePdf('<h1>Jose Álvarez</h1><p>Professional CV</p><p>Test content for PDF generation.</p>', 'Test_CV.pdf');
            }
          } catch (pdfError) {
            console.error('❌ PDF generation error:', pdfError);
            alert(`PDF Generation Error: ${pdfError}`);
          }
          subscription.unsubscribe();
        },
        error: (error) => {
          console.error('❌ API error:', error);
          // Generate test PDF to check if the issue is with API or PDF generation
          this.pdfGenerator.generatePdf('<h1>Test CV</h1><p>API failed, generating test PDF</p>', 'Test_CV.pdf')
            .then(() => console.log('✅ Test PDF generated'))
            .catch(err => console.error('❌ Test PDF failed:', err));
          subscription.unsubscribe();
        }
      });
    } catch (error) {
      console.error('❌ General error:', error);
      alert(`Error: ${error}`);
    }
  }
}
