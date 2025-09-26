import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, combineLatest } from 'rxjs';
import { map, switchMap, tap } from 'rxjs/operators';
import { CvApiService } from './cv-api.service';
import { 
  ProfileData, 
  ExperienceData, 
  TechnologiesData, 
  ContactData, 
  HomeData,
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
    console.log('🏠 HomeContentService: Starting to load content');
    // Try to load from new API first, fallback to local JSON
    this.loadFromApi().subscribe({
      next: (content) => {
        console.log('✅ HomeContentService: Successfully loaded content from API');
        this.contentSubject.next(content);
      },
      error: (error) => {
        console.warn('❌ HomeContentService: API loading failed, falling back to local JSON:', error);
        this.loadFromLocal();
      }
    });
  }

  private loadFromApi(): Observable<HomeContent> {
    console.log('🌐 HomeContentService: Loading data from dedicated home API endpoint');
    
    // Load from dedicated home endpoint - json_content is already extracted by CV API service
    return this.cvApiService.loadHome().pipe(
      map((homeContent) => {
        console.log('🔗 HomeContentService: Home content received:', !!homeContent);
        console.log('🔍 HomeContentService: Content structure:', homeContent);
        
        if (homeContent) {
          console.log('📋 HomeContentService: Content sections found:', {
            hasBanner: !!(homeContent as any).banner,
            hasFeatures: !!(homeContent as any).features,
            hasCvSection: !!(homeContent as any).cvSection,
            hasProjectMetrics: !!(homeContent as any).projectMetrics
          });
          
          // Validate the essential structure
          const content = homeContent as any;
          if (content.banner && content.features && content.cvSection) {
            console.log('🎉 HomeContentService: All essential sections present, using API content');
            return content as HomeContent;
          } else {
            console.warn('⚠️ HomeContentService: Missing essential sections, using fallback');
            return this.createFallbackHomeContent();
          }
        } else {
          console.warn('⚠️ HomeContentService: No content received from API, using fallback');
          return this.createFallbackHomeContent();
        }
      })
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
    profile?: ProfileData, 
    experience?: ExperienceData, 
    technologies?: TechnologiesData, 
    contact?: ContactData
  ): HomeContent {
    // Add comprehensive null checks and error handling
    console.log('🔍 Building home content from API data:', { 
      hasProfile: !!profile, 
      hasExperience: !!experience, 
      hasTechnologies: !!technologies, 
      hasContact: !!contact 
    });
    
    // Handle completely undefined API responses
    if (!profile && !experience && !technologies && !contact) {
      console.warn('⚠️ All API data is undefined, using complete fallback');
      return this.createFallbackHomeContent();
    }
    
    // Safely access nested properties with comprehensive fallbacks
    let currentExperience: any = null;
    if (experience && experience.experiences && Array.isArray(experience.experiences) && experience.experiences.length > 0) {
      currentExperience = experience.experiences[0];
    } else {
      console.warn('⚠️ No experience data available, using fallback for experience section');
    }
    
    return {
      banner: {
        heading: `${profile?.name || 'Professional'} - ${profile?.title || 'Software Engineer'}`,
        description: (profile?.summary || 'Experienced software engineer').substring(0, 200) + '...',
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
      projectMetrics: profile ? this.buildProjectMetricsFromProfile(profile) : this.createFallbackProjectMetrics(),
      cvSection: {
        sectionTitle: 'Professional Overview',
        contact: (contact && profile) ? this.buildContactInfoFromApi(contact, profile) : this.createFallbackContactInfo(),
        profile: {
          cardTitle: 'Profile',
          description: profile?.summary || 'Experienced software engineer with a passion for creating innovative solutions.',
          highlights: {
            title: 'Key Achievements',
            items: (profile?.keyAchievements || []).slice(0, 3).map(achievement => ({
              icon: 'star',
              title: achievement.split(':')[0],
              description: achievement.split(':')[1] || achievement
            }))
          }
        },
        skills: technologies ? this.buildSkillsFromTechnologies(technologies) : this.createFallbackSkillsSection(),
        experience: this.buildExperienceFromApi(currentExperience),
        education: {
          cardTitle: 'Education',
          institution: 'Professional Experience',
          description: `${experience?.summary?.totalYearsExperience || 0}+ years in enterprise software development`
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

  private buildHomeContentFromHomeApi(homeData: HomeData): HomeContent {
    console.log('🏗️ Building home content from dedicated Home API data');
    
    return {
      banner: {
        heading: homeData.title || 'Welcome to My Portfolio',
        description: homeData.description || 'Passionate about creating innovative solutions',
        buttons: {
          primary: homeData.ctaButtons?.find(btn => btn.type === 'primary') || {
            text: 'View My Work',
            route: '/experience',
            ariaLabel: 'Navigate to experience section'
          },
          secondary: homeData.ctaButtons?.find(btn => btn.type === 'secondary') || {
            text: 'Contact Me',
            route: '/contact',
            ariaLabel: 'Navigate to contact section'
          }
        }
      },
      features: {
        sectionTitle: 'What I Do',
        items: this.createFallbackFeatures() // Use fallback for now
      },
      projectMetrics: this.createFallbackProjectMetrics(), // Use fallback for now
      cvSection: {
        sectionTitle: 'Professional Overview',
        contact: this.createFallbackContactInfo(), // Use fallback for now
        profile: {
          cardTitle: 'Profile',
          description: homeData.description || 'Experienced software engineer with a passion for innovation.',
          highlights: {
            title: 'Key Achievements',
            items: (homeData.highlights || []).slice(0, 3).map(highlight => ({
              icon: 'star',
              title: highlight.split(':')[0] || highlight,
              description: highlight.split(':')[1] || ''
            }))
          }
        },
        skills: this.createFallbackSkillsSection(), // Use fallback for now
        experience: {
          cardTitle: 'Current Role',
          currentRole: {
            title: homeData.featuredContent?.currentPosition || homeData.subtitle || 'Software Engineer',
            description: homeData.description || 'Passionate about creating innovative solutions',
            achievements: (homeData.highlights || []).slice(0, 3).map(highlight => ({
              icon: 'award',
              title: highlight.split(':')[0] || highlight,
              description: highlight.split(':')[1] || ''
            }))
          },
          previousExperience: `${homeData.featuredContent?.yearsExperience || 0}+ years of professional experience`,
          cta: {
            text: 'View Full Experience',
            route: '/experience',
            ariaLabel: 'Navigate to detailed experience page'
          }
        },
        education: {
          cardTitle: 'Education',
          institution: 'Professional Experience',
          description: `${homeData.featuredContent?.yearsExperience || 0}+ years in enterprise software development`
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

  private buildFeaturesFromTechnologies(technologies?: TechnologiesData): FeatureItem[] {
    // Extract core technologies and create feature items
    if (!technologies) {
      console.warn('⚠️ Technologies data is undefined, using fallback features');
      return this.createFallbackFeatures();
    }
    
    const coreSkills = technologies.coreSkills?.slice(0, 3) || [];
    
    if (coreSkills.length === 0) {
      console.warn('⚠️ No core skills found, using fallback features');
      return this.createFallbackFeatures();
    }
    
    return coreSkills.map(tech => ({
      icon: 'code',
      title: tech?.name || 'Technology',
      description: tech?.description || `${tech?.experienceYears || 0}+ years experience`,
      linkText: 'Learn More',
      linkRoute: '/technologies',
      ariaLabel: `Learn more about ${tech?.name || 'this technology'}`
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

  // Fallback methods for handling undefined API data
  private createFallbackHomeContent(): HomeContent {
    console.log('📋 Creating complete fallback home content');
    return this.createFallbackContent(); // Use existing fallback
  }

  private createFallbackFeatures(): FeatureItem[] {
    console.log('📋 Creating fallback features');
    return [
      {
        icon: 'code',
        title: 'Frontend Development',
        description: 'Modern web applications with Angular and React',
        linkText: 'Learn More',
        linkRoute: '/technologies',
        ariaLabel: 'Learn more about frontend development'
      },
      {
        icon: 'server',
        title: 'Backend Services',
        description: 'Scalable APIs and microservices',
        linkText: 'Learn More',
        linkRoute: '/technologies',
        ariaLabel: 'Learn more about backend development'
      },
      {
        icon: 'cloud',
        title: 'Cloud Solutions',
        description: 'Azure and AWS cloud architecture',
        linkText: 'Learn More',
        linkRoute: '/technologies',
        ariaLabel: 'Learn more about cloud solutions'
      }
    ];
  }

  private createFallbackProjectMetrics(): any {
    console.log('📋 Creating fallback project metrics');
    return {
      sectionTitle: 'Project Metrics',
      subtitle: 'Professional achievements and impact',
      keyMetrics: [
        { icon: 'code', value: '5+', label: 'Years Experience', description: 'Professional software development' },
        { icon: 'project-diagram', value: '10+', label: 'Projects', description: 'Successfully delivered' },
        { icon: 'users', value: '3+', label: 'Team Lead', description: 'Experience leading teams' }
      ],
      realWorldAchievements: [
        { icon: 'award', title: 'Full Stack Development', description: 'End-to-end application development' },
        { icon: 'cloud', title: 'Cloud Architecture', description: 'Scalable cloud solutions' },
        { icon: 'code-branch', title: 'DevOps Integration', description: 'CI/CD and automation' }
      ]
    };
  }

  private createFallbackContactInfo(): any {
    console.log('📋 Creating fallback contact info');
    return {
      cardTitle: 'Contact',
      email: 'contact@example.com',
      phone: 'Available upon request',
      location: 'Remote / Flexible',
      availability: {
        status: 'Open to opportunities',
        message: 'Ready to discuss new projects'
      }
    };
  }

  private createFallbackSkillsSection(): any {
    console.log('📋 Creating fallback skills section');
    return {
      cardTitle: 'Skills',
      categories: [
        {
          name: 'Frontend',
          skills: ['Angular', 'React', 'TypeScript', 'HTML/CSS']
        },
        {
          name: 'Backend',
          skills: ['Node.js', 'C#', 'Python', 'REST APIs']
        },
        {
          name: 'Cloud',
          skills: ['Azure', 'AWS', 'Docker', 'Kubernetes']
        }
      ]
    };
  }
}
