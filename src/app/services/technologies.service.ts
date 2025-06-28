import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, of } from 'rxjs';
import { map, tap } from 'rxjs/operators';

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
 * Interface for currently learning items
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

  constructor(private http: HttpClient) {
    this.loadContent();
  }

  private loadContent(): void {
    this.http.get<TechnologiesContent>('/assets/data/technologies-content.json')
      .pipe(
        tap(content => console.log('Technologies content loaded:', content))
      )
      .subscribe({
        next: (content) => this.contentSubject.next(content),
        error: (error) => {
          console.error('Error loading technologies content:', error);
          // You could load fallback content here if needed
        }
      });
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
   * Get currently learning technologies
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
