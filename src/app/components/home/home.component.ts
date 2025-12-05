import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule, ClrIconModule, ClrTimelineLayout, ClrTimelineStepState } from '@clr/angular';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import {
  ClarityIcons,
  userIcon,
  codeIcon,
  briefcaseIcon,
  envelopeIcon,
  searchIcon,
  organizationIcon,
  talkBubblesIcon,
  bullseyeIcon,
  libraryIcon,
  thinClientIcon,
  phoneHandsetIcon,
  mapMarkerIcon,
  networkGlobeIcon,
  refreshIcon,
  shieldIcon,
  boltIcon,
  buildingIcon,
  dashboardIcon,
  successStandardIcon,
  applicationsIcon,
  storageIcon,
  cloudScaleIcon,
  rackServerIcon,
  pieChartIcon,
  repeatIcon,
  playIcon,
  deployIcon,
  syncIcon,
  timelineIcon,
  blocksGroupIcon,
  fileGroupIcon,
  pasteIcon,
  cloudIcon,
  barChartIcon,
  dollarIcon,
  clockIcon,
  bankIcon,
  accessibility1Icon,
  downloadIcon,
  angleIcon,
  fileIcon,
  cloudNetworkIcon,
  shieldCheckIcon,
  compassIcon
} from '@cds/core/icon';
import { ThemedImageComponent } from '../../shared/themed-image/themed-image.component';
import { HomeContentService, HomeContent } from '../../services/home-content.service';
import { CvService } from '../../services/cv.service';
import { environment } from '../../../environments/environment';

// Register the icons
ClarityIcons.addIcons(
  userIcon,
  codeIcon,
  briefcaseIcon,
  envelopeIcon,
  searchIcon,
  organizationIcon,
  talkBubblesIcon,
  bullseyeIcon,
  libraryIcon,
  thinClientIcon,
  phoneHandsetIcon,
  mapMarkerIcon,
  networkGlobeIcon,
  refreshIcon,
  shieldIcon,
  boltIcon,
  buildingIcon,
  dashboardIcon,
  successStandardIcon,
  applicationsIcon,
  storageIcon,
  cloudScaleIcon,
  rackServerIcon,
  pieChartIcon,
  repeatIcon,
  playIcon,
  deployIcon,
  syncIcon,
  timelineIcon,
  blocksGroupIcon,
  fileGroupIcon,
  pasteIcon,
  cloudIcon,
  barChartIcon,
  dollarIcon,
  clockIcon,
  bankIcon,
  accessibility1Icon,
  downloadIcon,
  angleIcon,
  fileIcon,
  cloudNetworkIcon,
  shieldCheckIcon,
  compassIcon

);

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ClarityModule, RouterModule, ClrIconModule, ThemedImageComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  // encapsulation: ViewEncapsulation.None,
})
export class HomeComponent implements OnInit, OnDestroy {
  currentTheme: 'light' | 'dark' = 'light';

  // Timeline enums for template use
  ClrTimelineLayout = ClrTimelineLayout;
  ClrTimelineStepState = ClrTimelineStepState;
  private themeObserver?: MutationObserver;

  private destroy$ = new Subject<void>();
  content: HomeContent | null = null;
  projectMetrics: unknown = null;

  constructor(
    private homeContentService: HomeContentService,
    private cvService: CvService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    // Detect initial theme
    this.setThemeFromBody();
    // Listen for theme changes (if theme is toggled via attribute)
    this.themeObserver = new MutationObserver(() => this.setThemeFromBody());
    this.themeObserver.observe(document.body, { attributes: true, attributeFilter: ['cds-theme'] });
    // Load content directly from services
    this.homeContentService.getContent()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (content) => {
          this.content = content;
        },
        error: (error) => {
          if (environment.debug?.enableApiLogging) {
            console.error('Error loading home content:', error);
          }
          // Error handling
        }
      });

    this.homeContentService.getProjectMetricsContent()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (metrics) => {
          this.projectMetrics = metrics;
        },
        error: () => {
          // Error handling
        }
      });
  }

  ngOnDestroy(): void {
    // Disconnect theme observer if present
    if (this.themeObserver) {
      this.themeObserver.disconnect();
    }
    this.destroy$.next();
    this.destroy$.complete();
  }

  // Helper to set theme from body attribute
  private setThemeFromBody(): void {
    const theme = document.body.getAttribute('cds-theme');
    this.currentTheme = theme === 'dark' ? 'dark' : 'light';
  }

  // Method to open email client - delegated to service
  openEmailClient(): void {
    this.homeContentService.openEmailClient();
  }

  // Method to download CV (executive or extended)
  downloadCV(type: 'executive' | 'extended' = 'executive'): void {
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

  // Method to view compact CV
  viewCompactCV(): void {
    this.router.navigate(['/compact-cv']);
  }

  // TrackBy function for features
  trackByFeature(index: number, feature: { title?: string }): string | number {
    return feature.title || index;
  }

  // TrackBy function for profile highlights
  trackByHighlight(index: number, highlight: { title?: string }): string | number {
    return highlight.title || index;
  }

  // TrackBy function for skills
  trackBySkill(index: number, skill: string): string {
    return skill || index.toString();
  }

  // TrackBy function for achievements
  trackByAchievement(index: number, achievement: { title?: string }): string {
    return achievement.title || index.toString();
  }

  // TrackBy function for call-to-action items
  trackByCallToActionItem(index: number, item: { title?: string }): string {
    return item.title || index.toString();
  }

  // TrackBy function for project metrics
  trackByMetric(index: number, metric: { label?: string }): string | number {
    return metric.label || index;
  }

  // TrackBy function for timeline steps
  trackByTimelineStep(index: number, step: { title?: string }): string | number {
    return step.title || index;
  }

  // TrackBy function for tech stack
  trackByTechStack(index: number, tech: { name?: string }): string | number {
    return tech.name || index;
  }

  // TrackBy function for business impact
  trackByBusinessImpact(index: number, impact: { label?: string }): string | number {
    return impact.label || index;
  }

  // Method to get timeline state enum value
  getTimelineState(state: string): ClrTimelineStepState {
    switch (state) {
      case 'SUCCESS':
        return ClrTimelineStepState.SUCCESS;
      case 'CURRENT':
        return ClrTimelineStepState.CURRENT;
      case 'ERROR':
        return ClrTimelineStepState.ERROR;
      case 'NOT_STARTED':
        return ClrTimelineStepState.NOT_STARTED;
      case 'PROCESSING':
        return ClrTimelineStepState.PROCESSING;
      default:
        return ClrTimelineStepState.NOT_STARTED;
    }
  }

  // Method to scroll to features section
  scrollToFeatures(): void {
    const featuresElement = document.getElementById('features');
    if (featuresElement) {
      featuresElement.scrollIntoView({ behavior: 'smooth' });
      // Set focus to the features heading for screen readers
      setTimeout(() => {
        const featuresHeading = document.getElementById('features-heading');
        if (featuresHeading) {
          featuresHeading.focus();
        }
      }, 500); // Wait for smooth scroll to complete
    }
  }
}
