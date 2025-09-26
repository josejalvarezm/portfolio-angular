import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { CvApiService } from './cv-api.service';

/**
 * Interface for technology items with name and experience
 */
export interface TechnologyItem {
  name: string;
  experience: string;
}

/**
 * Interface for hero skill items with enhanced properties
 */
export interface HeroSkill {
  name: string;
  experience: string;
  experienceYears: number;
  proficiencyPercent: number;
  level: 'Expert' | 'Advanced' | 'Intermediate';
  icon: string;
}

/**
 * Interface for technology skill with proficiency
 */
export interface TechnologySkill {
  name: string;
  experience: string;
  experienceYears: number;
  proficiencyPercent: number;
  level: 'Expert' | 'Advanced' | 'Intermediate' | 'Learning';
}

/**
 * Interface for technology category with enhanced skills
 */
export interface EnhancedTechnologyCategory {
  name: string;
  icon: string;
  technologies: TechnologySkill[];
}

/**
 * Interface for Continuous Innovation items
 */
export interface LearningItem {
  name: string;
  category: string;
  status: 'Active' | 'Research' | 'POC';
  icon: string;
}

/**
 * Interface for key achievements
 */
export interface Achievement {
  title: string;
  description: string;
  technologies: string[];
  icon: string;
}

/**
 * Interface for research items with name and category
 */
export interface ResearchItem {
  name: string;
  category: string;
}

/**
 * Interface for technology evolution timeline items
 */
export interface TechnologyEvolution {
  period: string;
  technologies: string;
}

/**
 * Interface for technical expertise categories
 */
export interface TechnicalExpertise {
  frontend: TechnologyItem[];
  backend: TechnologyItem[];
  database: TechnologyItem[];
  cloudDevOps: TechnologyItem[];
  legacy: TechnologyItem[];
}

/**
 * Interface for technology category in an era
 */
export interface TechnologyCategory {
  name: string;
  icon: string;
  technologies: TechnologyItem[];
}

/**
 * Interface for technology era timeline items
 */
export interface TechnologyEra {
  period: string;
  title: string;
  description: string;
  categories: TechnologyCategory[];
  highlights?: string[];
}

/**
 * Main interface for all technology-related content
 */
export interface TechnologiesContent {
  heroSkills: HeroSkill[];
  technologyCategories: EnhancedTechnologyCategory[];
  currentlyLearning: LearningItem[];
  keyAchievements: Achievement[];
  coreStack: TechnologyItem[];
  technicalExpertise: TechnicalExpertise;
  technologyEvolution: TechnologyEvolution[];
  currentResearch: ResearchItem[];
  technologyEras: TechnologyEra[];
}

/**
 * Technologies Service
 *
 * Provides all technology-related data for the application including:
 * - Core technology stack and skills
 * - Technology categories and expertise levels
 * - Technology evolution timeline
 * - Current research and learning items
 * - Key technical achievements
 */
@Injectable({
  providedIn: 'root'
})
export class TechnologiesService {
  private contentSubject = new BehaviorSubject<TechnologiesContent | null>(null);
  public content$ = this.contentSubject.asObservable();

  constructor(
    private http: HttpClient,
    private cvApiService: CvApiService
  ) {
    this.loadContent();
  }

  private loadContent(): void {
    console.log('🌐 TechnologiesService: Starting to load content');
    // Try to load from API first, fallback to local JSON
    this.loadFromApi().subscribe({
      next: (content) => {
        console.log('✅ TechnologiesService: Successfully loaded content from API');
        this.contentSubject.next(content);
      },
      error: (error) => {
        console.warn('❌ TechnologiesService: API loading failed, falling back to local JSON:', error);
        this.loadFromLocal();
      }
    });
  }

  private loadFromApi(): Observable<TechnologiesContent> {
    console.log('🌐 TechnologiesService: Loading data from technologies API endpoint');
    
    // Load from dedicated technologies endpoint - json_content is already extracted by CV API service
    return this.cvApiService.loadTechnologies().pipe(
      map((technologiesData) => {
        console.log('🔗 TechnologiesService: Technologies content received:', !!technologiesData);
        console.log('🔍 TechnologiesService: Content structure:', technologiesData);
        
        if (technologiesData) {
          // The technologiesData should already be the json_content from the API
          const content = technologiesData as any;
          console.log('📋 TechnologiesService: Content sections found:', {
            hasHeroSkills: !!(content.heroSkills),
            hasTechnologyCategories: !!(content.technologyCategories),
            hasCurrentlyLearning: !!(content.currentlyLearning),
            hasKeyAchievements: !!(content.keyAchievements)
          });
          
          if (content.heroSkills || content.technologyCategories) {
            console.log('🎉 TechnologiesService: Essential sections present, using API content');
            return content as TechnologiesContent;
          } else {
            console.warn('⚠️ TechnologiesService: Missing essential sections, using fallback');
            return this.createFallbackTechnologiesContent();
          }
        } else {
          console.warn('⚠️ TechnologiesService: No content received from API, using fallback');
          return this.createFallbackTechnologiesContent();
        }
      })
    );
  }

  private loadFromLocal(): void {
    console.log('📁 TechnologiesService: Loading from local JSON file');
    this.http.get<TechnologiesContent>('/assets/data/technologies-content.json')
      .subscribe({
        next: (content) => {
          console.log('✅ TechnologiesService: Local JSON loaded successfully');
          this.contentSubject.next(content);
        },
        error: (error) => {
          console.error('❌ TechnologiesService: Error loading local JSON:', error);
          console.log('📋 TechnologiesService: Using fallback content');
          this.contentSubject.next(this.createFallbackTechnologiesContent());
        }
      });
  }

  private createFallbackTechnologiesContent(): TechnologiesContent {
    console.log('📋 TechnologiesService: Creating fallback technologies content');
    return {
      heroSkills: [
        {
          name: 'C#/.NET',
          experience: '19 years',
          experienceYears: 19,
          proficiencyPercent: 95,
          level: 'Expert',
          icon: 'code'
        },
        {
          name: 'Angular',
          experience: '3+ years',
          experienceYears: 3,
          proficiencyPercent: 85,
          level: 'Advanced',
          icon: 'web'
        },
        {
          name: 'SQL Server',
          experience: '20+ years',
          experienceYears: 20,
          proficiencyPercent: 90,
          level: 'Expert',
          icon: 'database'
        }
      ],
      technologyCategories: [],
      currentlyLearning: [],
      keyAchievements: [],
      coreStack: [],
      technicalExpertise: {
        frontend: [],
        backend: [],
        database: [],
        cloudDevOps: [],
        legacy: []
      },
      technologyEvolution: [],
      currentResearch: [],
      technologyEras: []
    };
  }

  getContent(): Observable<TechnologiesContent | null> {
    return this.content$;
  }

  /**
   * Get hero skills - top 6 core technologies with visual emphasis
   */
  getHeroSkills(): Observable<HeroSkill[]> {
    return this.content$.pipe(
      map(content => content?.heroSkills || [])
    );
  }

  /**
   * Get technology categories with enhanced skill data
   */
  getTechnologyCategories(): Observable<EnhancedTechnologyCategory[]> {
    return this.content$.pipe(
      map(content => content?.technologyCategories || [])
    );
  }

  /**
   * Get Continuous Innovation technologies
   */
  getCurrentlyLearning(): Observable<LearningItem[]> {
    return this.content$.pipe(
      map(content => content?.currentlyLearning || [])
    );
  }

  /**
   * Get key technical achievements
   */
  getKeyAchievements(): Observable<Achievement[]> {
    return this.content$.pipe(
      map(content => content?.keyAchievements || [])
    );
  }

  /**
   * Get core technology stack with experience levels
   */
  getCoreStack(): Observable<TechnologyItem[]> {
    return this.content$.pipe(
      map(content => content?.coreStack || [])
    );
  }

  /**
   * Get detailed technical expertise by category
   */
  getTechnicalExpertise(): Observable<TechnicalExpertise> {
    return this.content$.pipe(
      map(content => content?.technicalExpertise || {
        frontend: [],
        backend: [],
        database: [],
        cloudDevOps: [],
        legacy: []
      })
    );
  }

  /**
   * Get technology evolution timeline
   */
  getTechnologyEvolution(): Observable<TechnologyEvolution[]> {
    return this.content$.pipe(
      map(content => content?.technologyEvolution || [])
    );
  }

  /**
   * Get current research and proof of concept projects
   */
  getCurrentResearch(): Observable<ResearchItem[]> {
    return this.content$.pipe(
      map(content => content?.currentResearch || [])
    );
  }

  /**
   * Get technology eras for timeline display
   */
  getTechnologyEras(): Observable<TechnologyEra[]> {
    return this.content$.pipe(
      map(content => content?.technologyEras || [])
    );
  }

  /**
   * Get unique research categories from the currentResearch array
   * @returns Array of unique category names
   */
  getResearchCategories(): Observable<string[]> {
    return this.getCurrentResearch().pipe(
      map(research => [...new Set(research.map(tech => tech.category))])
    );
  }

  /**
   * Filter research items by category
   * @param category The category to filter by
   * @returns Array of research items in the specified category
   */
  getResearchByCategory(category: string): Observable<ResearchItem[]> {
    return this.getCurrentResearch().pipe(
      map(research => research.filter(tech => tech.category === category))
    );
  }
}
