import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, combineLatest } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';
import { CvApiService } from './cv-api.service';
import { 
  ProfileData, 
  ExperienceData, 
  TechnologiesData, 
  ContactData, 
  Experience,
  Achievement as ApiAchievement 
} from '../models/cv-api.interfaces';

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
  github?: {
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
  external?: boolean;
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

  constructor(
    private http: HttpClient, 
    private cvApiService: CvApiService
  ) {
    this.loadContent();
  }

  private loadContent(): void {
    // Try to load from new API first, fallback to local JSON
    this.loadFromApi().subscribe({
      next: (content) => this.contentSubject.next(content),
      error: (error) => {
        console.warn('API loading failed, falling back to local JSON:', error);
        this.loadFromLocal();
      }
    });
  }

  private loadFromApi(): Observable<HomeContent> {
    // Combine multiple API sections to build home content
    return combineLatest([
      this.cvApiService.loadProfile(),
      this.cvApiService.loadExperience(),
      this.cvApiService.loadTechnologies(),
      this.cvApiService.loadContact()
    ]).pipe(
      map(([profile, experience, technologies, contact]) => 
        this.buildHomeContentFromApi(profile, experience, technologies, contact)
      )
    );
  }

  private loadFromLocal(): void {
    this.http.get<HomeContent>('/assets/data/home-content.json')
      .subscribe({
        next: (content) => this.contentSubject.next(content),
        error: (error) => {
          console.error('Error loading home content from local JSON:', error);
          // Create minimal fallback content
          this.contentSubject.next(this.createFallbackContent());
        }
      });
  }

  private buildHomeContentFromApi(
    profile: ProfileData, 
    experience: ExperienceData, 
    technologies: TechnologiesData, 
    contact: ContactData
  ): HomeContent {
    // Transform API data into HomeContent structure
    const currentExperience = experience.experiences?.[0]; // Most recent
    
    return {
      banner: {
        heading: `${profile.name} - ${profile.title}`,
        description: profile.summary.substring(0, 200) + '...',
        buttons: {
          primary: {
            text: 'View Full CV',
            route: '/cv',
            ariaLabel: 'Navigate to full CV page'
          },
          secondary: {
            text: 'Contact Me',
            route: '/contact',
            ariaLabel: 'Go to contact page'
          }
        }
      },
      features: {
        sectionTitle: 'What I Do',
        items: this.buildFeaturesFromTechnologies(technologies)
      },
      projectMetrics: this.buildProjectMetricsFromProfile(profile),
      cvSection: {
        sectionTitle: 'Professional Overview',
        contact: this.buildContactInfoFromApi(contact, profile),
        profile: {
          cardTitle: 'Profile',
          description: profile.summary,
          highlights: {
            title: 'Key Achievements',
            items: profile.keyAchievements.slice(0, 3).map(achievement => ({
              icon: 'star',
              title: achievement.split(':')[0],
              description: achievement.split(':')[1] || achievement
            }))
          }
        },
        skills: this.buildSkillsFromTechnologies(technologies),
        experience: this.buildExperienceFromApi(currentExperience),
        education: {
          cardTitle: 'Education',
          institution: 'Professional Experience',
          description: `${experience.summary?.totalYearsExperience || 0}+ years in enterprise software development`
        },
        callToAction: {
          cardTitle: 'Let\'s Connect',
          description: 'Ready to discuss your next project or opportunity',
          navigationLabel: 'Contact Options',
          items: [],
          buttons: {
            primary: {
              text: 'View Full CV',
              route: '/cv',
              ariaLabel: 'View complete curriculum vitae'
            },
            secondary: {
              text: 'Contact Me',
              route: '/contact',
              ariaLabel: 'Get in touch'
            }
          }
        }
      }
    };
  }

  private buildFeaturesFromTechnologies(technologies: TechnologiesData): FeatureItem[] {
    // Extract core technologies and create feature items
    const coreSkills = technologies.coreSkills?.slice(0, 3) || [];
    return coreSkills.map(tech => ({
      icon: 'code',
      title: tech.name,
      description: tech.description || `${tech.experienceYears}+ years experience`,
      linkText: 'Learn More',
      linkRoute: '/technologies',
      ariaLabel: `Learn more about ${tech.name}`
    }));
  }

  private buildProjectMetricsFromProfile(profile: ProfileData): HomeContent['projectMetrics'] {
    return {
      sectionTitle: 'Portfolio Project',
      subtitle: profile.portfolioProject?.title || 'Professional Portfolio',
      realWorldAchievements: profile.keyAchievements.slice(0, 4).map((achievement, index) => ({
        icon: 'award',
        title: achievement.split(':')[0],
        description: achievement.split(':')[1] || achievement,
        timeframe: 'Recent'
      })),
      keyMetrics: [
        {
          icon: 'users',
          value: '10,000+',
          label: 'Users Served',
          description: 'High-availability systems'
        },
        {
          icon: 'speed',
          value: '3x',
          label: 'Performance Improvement',
          description: 'Optimized SQL operations'
        },
        {
          icon: 'clock',
          value: '80%',
          label: 'Deployment Time Reduction',
          description: 'CI/CD automation'
        }
      ]
    };
  }

  private buildContactInfoFromApi(contact: ContactData, profile: ProfileData): ContactInfo {
    const emailContact = contact.contactMethods?.find(method => method.type === 'email');
    const linkedinContact = contact.contactMethods?.find(method => method.type === 'linkedin');
    
    return {
      cardTitle: 'Contact Information',
      name: profile.name,
      emailButton: {
        text: emailContact?.display || profile.email,
        ariaLabel: 'Send email'
      },
      linkedin: {
        text: 'LinkedIn Profile',
        url: linkedinContact?.value || profile.linkedin,
        ariaLabel: 'View LinkedIn profile'
      }
    };
  }

  private buildSkillsFromTechnologies(technologies: TechnologiesData): SkillsSection {
    const coreSkills = technologies.coreSkills?.slice(0, 8).map(t => t.name) || [];
    const emergingSkills = technologies.emergingSkills?.slice(0, 5).map(t => t.name) || [];
    
    return {
      cardTitle: 'Technical Skills',
      currentStack: {
        title: 'Core Technologies',
        items: coreSkills
      },
      researchStack: {
        title: 'Emerging Skills',
        items: emergingSkills
      },
      note: {
        text: 'View complete technology stack',
        linkText: 'here',
        linkRoute: '/technologies',
        ariaLabel: 'View complete technology stack'
      }
    };
  }

  private buildExperienceFromApi(experience?: Experience): ExperienceSection {
    if (!experience) {
      return {
        cardTitle: 'Professional Experience',
        currentRole: {
          title: 'Software Engineer',
          description: 'Building scalable applications',
          achievements: []
        },
        previousExperience: 'Multiple roles in software development',
        cta: {
          text: 'View Full Experience',
          route: '/experience',
          ariaLabel: 'View complete work experience'
        }
      };
    }

    return {
      cardTitle: 'Professional Experience',
      currentRole: {
        title: `${experience.role} at ${experience.company}`,
        description: experience.description,
        achievements: experience.categories[0]?.achievements?.slice(0, 3).map((achievement: ApiAchievement) => ({
          icon: 'check',
          title: achievement.title,
          description: achievement.description
        })) || []
      },
      previousExperience: `Based in ${experience.location}`,
      cta: {
        text: 'View Full Experience',
        route: '/experience',
        ariaLabel: 'View complete work experience'
      }
    };
  }

  private createFallbackContent(): HomeContent {
    return {
      banner: {
        heading: 'Professional Software Engineer',
        description: 'Building scalable applications and leading technical teams',
        buttons: {
          primary: { text: 'View CV', route: '/cv', ariaLabel: 'View CV' },
          secondary: { text: 'Contact', route: '/contact', ariaLabel: 'Contact' }
        }
      },
      features: {
        sectionTitle: 'What I Do',
        items: []
      },
      projectMetrics: {
        sectionTitle: 'Portfolio',
        subtitle: 'Professional Work',
        realWorldAchievements: [],
        keyMetrics: []
      },
      cvSection: {
        sectionTitle: 'Professional Overview',
        contact: {
          cardTitle: 'Contact',
          name: 'Professional',
          emailButton: { text: 'Email', ariaLabel: 'Email' },
          linkedin: { text: 'LinkedIn', url: '#', ariaLabel: 'LinkedIn' }
        },
        profile: {
          cardTitle: 'Profile',
          description: 'Professional software engineer',
          highlights: { title: 'Highlights', items: [] }
        },
        skills: {
          cardTitle: 'Skills',
          currentStack: { title: 'Current', items: [] },
          researchStack: { title: 'Learning', items: [] },
          note: { text: 'More', linkText: 'here', linkRoute: '/skills', ariaLabel: 'More skills' }
        },
        experience: {
          cardTitle: 'Experience',
          currentRole: { title: 'Current Role', description: 'Software Development', achievements: [] },
          previousExperience: 'Multiple roles',
          cta: { text: 'View All', route: '/experience', ariaLabel: 'View all experience' }
        },
        education: {
          cardTitle: 'Education',
          institution: 'Professional Development',
          description: 'Continuous learning'
        },
        callToAction: {
          cardTitle: 'Connect',
          description: 'Let\'s discuss opportunities',
          navigationLabel: 'Contact',
          items: [],
          buttons: {
            primary: { text: 'CV', route: '/cv', ariaLabel: 'CV' },
            secondary: { text: 'Contact', route: '/contact', ariaLabel: 'Contact' }
          }
        }
      }
    };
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
  getProductionDeploymentInfo(): Observable<unknown> {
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
  getBusinessImpactMetrics(): Observable<unknown> {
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
