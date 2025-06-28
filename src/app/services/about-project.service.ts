import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, tap } from 'rxjs/operators';

/**
 * Interface for project statistics
 */
export interface ProjectStats {
  version: string;
  createdDate: string;
  lastUpdated: string;
  framework: string;
  designSystem: string;
  language: string;
  deployment: string;
  cicd: string;
}

/**
 * Interface for technology stack details
 */
export interface TechStackDetails {
  version: string;
  features: string[];
  reasoning: string;
}

/**
 * Interface for technology stack items
 */
export interface TechStackItem {
  name: string;
  icon: string;
  description: string;
  details: TechStackDetails;
}

/**
 * Interface for architecture decisions
 */
export interface ArchitectureDecision {
  decision: string;
  reasoning: string;
  impact: string;
  icon: string;
}

/**
 * Interface for project features
 */
export interface ProjectFeature {
  title: string;
  description: string;
  icon: string;
}

/**
 * Interface for AI collaboration journey phases
 */
export interface CollaborationPhase {
  phase: string;
  description: string;
  achievement: string;
}

/**
 * Interface for AI collaboration story
 */
export interface AICollaborationStory {
  introduction: string;
  journey: CollaborationPhase[];
  collaboration: string;
}

/**
 * Interface for project URLs
 */
export interface ProjectUrls {
  github: string;
  live: string;
}

/**
 * Main interface for all about-project content
 */
export interface AboutProjectContent {
  projectStats: ProjectStats;
  techStack: TechStackItem[];
  architectureDecisions: ArchitectureDecision[];
  features: ProjectFeature[];
  aiCollaborationStory: AICollaborationStory;
  urls: ProjectUrls;
}

/**
 * About Project Service
 *
 * Provides all about-project related data for the application including:
 * - Project statistics and metadata
 * - Technology stack and architecture decisions
 * - Project features and capabilities
 * - AI collaboration story and journey
 * - External URLs and links
 */
@Injectable({
  providedIn: 'root'
})
export class AboutProjectService {
  private contentSubject = new BehaviorSubject<AboutProjectContent | null>(null);
  public content$ = this.contentSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadContent();
  }

  private loadContent(): void {
    this.http.get<AboutProjectContent>('/assets/data/about-project-content.json')
      .pipe(
        tap(content => console.log('About project content loaded:', content))
      )
      .subscribe({
        next: (content) => this.contentSubject.next(content),
        error: (error) => {
          console.error('Error loading about project content:', error);
          // You could load fallback content here if needed
        }
      });
  }

  /**
   * Get all about project content
   */
  getContent(): Observable<AboutProjectContent | null> {
    return this.content$;
  }

  /**
   * Get project statistics
   */
  getProjectStats(): Observable<ProjectStats | null> {
    return this.content$.pipe(
      map(content => content?.projectStats || null)
    );
  }

  /**
   * Get technology stack
   */
  getTechStack(): Observable<TechStackItem[]> {
    return this.content$.pipe(
      map(content => content?.techStack || [])
    );
  }

  /**
   * Get architecture decisions
   */
  getArchitectureDecisions(): Observable<ArchitectureDecision[]> {
    return this.content$.pipe(
      map(content => content?.architectureDecisions || [])
    );
  }

  /**
   * Get project features
   */
  getFeatures(): Observable<ProjectFeature[]> {
    return this.content$.pipe(
      map(content => content?.features || [])
    );
  }

  /**
   * Get AI collaboration story
   */
  getAICollaborationStory(): Observable<AICollaborationStory | null> {
    return this.content$.pipe(
      map(content => content?.aiCollaborationStory || null)
    );
  }

  /**
   * Get project URLs
   */
  getUrls(): Observable<ProjectUrls | null> {
    return this.content$.pipe(
      map(content => content?.urls || null)
    );
  }

  /**
   * Get GitHub URL
   */
  getGitHubUrl(): Observable<string> {
    return this.content$.pipe(
      map(content => content?.urls?.github || '#')
    );
  }

  /**
   * Get live site URL
   */
  getLiveUrl(): Observable<string> {
    return this.content$.pipe(
      map(content => content?.urls?.live || 'https://{YOUR_DOMAIN}')
    );
  }

  /**
   * Get technologies by category (frontend, backend, etc.)
   */
  getTechnologiesByCategory(category: string): Observable<TechStackItem[]> {
    return this.content$.pipe(
      map(content => {
        if (!content?.techStack) return [];
        
        const categoryMap: { [key: string]: string[] } = {
          'frontend': ['Angular', 'TypeScript', 'SCSS'],
          'design': ['VMware Clarity'],
          'deployment': ['Azure Static Web Apps', 'Azure DevOps']
        };
        
        const categoryTechs = categoryMap[category.toLowerCase()] || [];
        return content.techStack.filter(tech => 
          categoryTechs.some(cat => tech.name.toLowerCase().includes(cat.toLowerCase()))
        );
      })
    );
  }

  /**
   * Get collaboration journey phases
   */
  getCollaborationJourney(): Observable<CollaborationPhase[]> {
    return this.content$.pipe(
      map(content => content?.aiCollaborationStory?.journey || [])
    );
  }
}
