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

export interface TimelineItem {
  date: string;
  title: string;
  description: string;
  state: string;
  highlight?: boolean;
  icon?: string;
}

export interface TechStackItem {
  name: string;
  icon: string;
  type: string;
}

export interface BusinessImpactItem {
  icon: string;
  value: string;
  label: string;
  detail: string;
  type: string;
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
    badge?: {
      icon: string;
      text: string;
    };
    keyMetrics: ProjectMetric[];
    timeline?: TimelineItem[];
    techStack?: TechStackItem[];
    businessImpact?: BusinessImpactItem[];
    callToAction?: {
      heading: string;
      description: string;
    };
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

  // Method to get production deployment info from JSON data
  getProductionDeploymentInfo(): Observable<any> {
    return this.content$.pipe(
      map(content => {
        if (!content?.projectMetrics) return null;
        
        const timeline = content.projectMetrics.timeline;
        const deploymentEntry = timeline?.find(t => t.title.includes('Production Deployment'));
        
        return {
          deploymentDate: deploymentEntry?.date || '2025-06-03',
          daysToProduction: 8,
          description: deploymentEntry?.description || 'Production deployment complete',
          status: 'Live and Stable',
          daysSinceLaunch: this.calculateDaysSince(deploymentEntry?.date || '2025-06-03'),
          techStack: content.projectMetrics.techStack || []
        };
      })
    );
  }

  // Method to get business impact metrics from JSON data
  getBusinessImpactMetrics(): Observable<any> {
    return this.content$.pipe(
      map(content => {
        if (!content?.projectMetrics) return null;
        
        // Extract business metrics from existing JSON structure
        const projectMetrics = content.projectMetrics;
        return {
          costSavings: projectMetrics.keyMetrics?.find(m => m.label === 'Cost Savings'),
          productivity: projectMetrics.keyMetrics?.find(m => m.label === 'Productivity Gain'),
          timeline: projectMetrics.keyMetrics?.find(m => m.label === 'MVP to Production'),
          uptime: projectMetrics.keyMetrics?.find(m => m.label === 'Uptime'),
          achievements: projectMetrics.realWorldAchievements
        };
      })
    );
  }

  // Helper method to calculate days since a date
  private calculateDaysSince(dateString: string): number {
    const startDate = new Date(dateString);
    const currentDate = new Date();
    const timeDifference = currentDate.getTime() - startDate.getTime();
    return Math.floor(timeDifference / (1000 * 3600 * 24));
  }

  // Method to get development timeline from JSON data
  getDevelopmentTimeline(): Observable<TimelineItem[]> {
    return this.content$.pipe(
      map(content => content?.projectMetrics?.timeline || [])
    );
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
