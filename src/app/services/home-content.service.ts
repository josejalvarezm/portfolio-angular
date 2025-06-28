  import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, of } from 'rxjs';
import { map, tap } from 'rxjs/operators';

export interface ButtonConfig {
  text: string;
  route?: string;
  ariaDescription?: string;
  ariaLabel?: string;
}

export interface FeatureItem {
  icon: string;
  title: string;
  description: string;
  linkText: string;
  linkRoute: string;
  ariaLabel: string;
}

export interface ContactInfo {
  cardTitle: string;
  name: string;
  emailButton: ButtonConfig;
  linkedin: {
    text: string;
    url: string;
    ariaLabel: string;
  };
}

export interface ProfileHighlight {
  icon: string;
  title: string;
  description: string;
  link?: {
    url: string;
    text: string;
    ariaLabel: string;
  };
}

export interface SkillsSection {
  cardTitle: string;
  currentStack: {
    title: string;
    items: string[];
  };
  researchStack: {
    title: string;
    items: string[];
  };
  note: {
    text: string;
    linkText: string;
    linkRoute: string;
    ariaLabel: string;
  };
}

export interface Achievement {
  icon: string;
  title: string;
  description: string;
}

export interface ExperienceSection {
  cardTitle: string;
  currentRole: {
    title: string;
    description: string;
    achievements: Achievement[];
  };
  previousExperience: string;
  cta: {
    text: string;
    route: string;
    ariaLabel: string;
  };
}

export interface CallToActionItem {
  icon: string;
  title: string;
  description: string;
  linkText: string;
  linkRoute: string;
  ariaLabel: string;
}

export interface ProjectMetric {
  icon: string;
  value: string;
  label: string;
  description: string;
}

export interface RealWorldAchievement {
  icon: string;
  title: string;
  description: string;
  metric?: string;
  timeframe?: string;
}

export interface HomeContent {
  banner: {
    heading: string;
    description: string;
    buttons: {
      primary: ButtonConfig;
      secondary: ButtonConfig;
    };
  };
  features: {
    sectionTitle: string;
    items: FeatureItem[];
  };
  projectMetrics: {
    sectionTitle: string;
    subtitle: string;
    keyMetrics: ProjectMetric[];
    realWorldAchievements: RealWorldAchievement[];
  };
  cvSection: {
    sectionTitle: string;
    contact: ContactInfo;
    profile: {
      cardTitle: string;
      description: string;
      highlights: {
        title: string;
        items: ProfileHighlight[];
      };
    };
    skills: SkillsSection;
    experience: ExperienceSection;
    education: {
      cardTitle: string;
      institution: string;
      description: string;
    };
    callToAction: {
      cardTitle: string;
      description: string;
      navigationLabel: string;
      items: CallToActionItem[];
      buttons: {
        primary: ButtonConfig;
        secondary: ButtonConfig;
      };
    };
  };
}

@Injectable({
  providedIn: 'root'
})
export class HomeContentService {
  private contentSubject = new BehaviorSubject<HomeContent | null>(null);
  public content$ = this.contentSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadContent();
  }

  private loadContent(): void {
    this.http.get<HomeContent>('/assets/data/home-content.json')
      .pipe(
        tap(content => console.log('Home content loaded:', content))
      )
      .subscribe({
        next: (content) => this.contentSubject.next(content),
        error: (error) => {
          console.error('Error loading home content:', error);
          // You could load fallback content here if needed
        }
      });
  }

  getContent(): Observable<HomeContent | null> {
    return this.content$;
  }

  // Convenience methods for specific sections
  getBannerContent(): Observable<HomeContent['banner'] | null> {
    return this.content$.pipe(
      map(content => content?.banner || null)
    );
  }

  getFeaturesContent(): Observable<HomeContent['features'] | null> {
    return this.content$.pipe(
      map(content => content?.features || null)
    );
  }

  getCvSectionContent(): Observable<HomeContent['cvSection'] | null> {
    return this.content$.pipe(
      map(content => content?.cvSection || null)
    );
  }

  // New convenience method for project metrics
  getProjectMetricsContent(): Observable<HomeContent['projectMetrics'] | null> {
    return this.content$.pipe(
      map(content => content?.projectMetrics || null)
    );
  }

  // Method to get real-world achievements
  getRealWorldAchievements(): Observable<RealWorldAchievement[]> {
    return this.content$.pipe(
      map(content => content?.projectMetrics?.realWorldAchievements || [])
    );
  }

  // Method to get key project metrics
  getKeyProjectMetrics(): Observable<ProjectMetric[]> {
    return this.content$.pipe(
      map(content => content?.projectMetrics?.keyMetrics || [])
    );
  }

  // Method to get production deployment info
  getProductionDeploymentInfo(): Observable<any> {
    const deploymentInfo = {
      deploymentDate: '2025-06-03',
      daysToProduction: 8,
      domain: 'Custom Cloudflare Domain',
      hosting: 'Azure Static Web Apps',
      status: 'Live and Stable',
      daysSinceLaunch: this.calculateDaysSince('2025-06-03'),
      achievements: [
        'Zero downtime since launch',
        'Continuous deployment pipeline',
        'Production-grade performance',
        '24/7 availability'
      ]
    };

    return of(deploymentInfo);
  }

  // Method to calculate business impact metrics
  getBusinessImpactMetrics(): Observable<any> {
    const businessMetrics = {
      costSavings: {
        totalSaved: '$35,000',
        percentageSaved: '73%',
        hoursSaved: 350,
        productivityMultiplier: '3.5x'
      },
      timeToMarket: {
        actualDays: 8,
        traditionalDays: 90,
        improvement: '92% faster'
      },
      operationalCosts: {
        monthly: '$1',
        annual: '$12',
        traditionalAlternative: '$1,212',
        savings: '99%'
      },
      qualityMetrics: {
        productionQuality: '94%',
        maintainabilityScore: '94%',
        scalabilityScore: '92%',
        uptime: '100%'
      }
    };

    return of(businessMetrics);
  }

  // Helper method to calculate days since a date
  private calculateDaysSince(dateString: string): number {
    const startDate = new Date(dateString);
    const currentDate = new Date();
    const timeDifference = currentDate.getTime() - startDate.getTime();
    return Math.floor(timeDifference / (1000 * 3600 * 24));
  }

  // Method to get development timeline
  getDevelopmentTimeline(): Observable<any> {
    const timeline = [
      {
        phase: 'Initialization',
        date: '2025-05-26',
        duration: '1 day',
        description: 'Project setup and foundation'
      },
      {
        phase: 'Core Development',
        date: '2025-05-27',
        duration: '2 days',
        description: 'Peak productivity: 84 commits'
      },
      {
        phase: 'Production Deployment',
        date: '2025-06-03',
        duration: '8 days total',
        description: '🚀 Live website with custom domain',
        milestone: true
      },
      {
        phase: 'Live Enhancements',
        date: '2025-06-04',
        duration: 'Ongoing',
        description: 'Continuous improvements to live site'
      }
    ];

    return of(timeline);
  }

  // Method to reload content (useful for content management)
  reloadContent(): void {
    this.loadContent();
  }

  // Method for email functionality
  openEmailClient(): void {
    const email = '{YOUR_EMAIL}';
    const subject = 'Professional Inquiry';
    const body = 'Hello Jose,\n\nI found your profile and would like to discuss...';

    const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoLink, '_self');
  }
}
