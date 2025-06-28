import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, tap } from 'rxjs/operators';

/**
 * Interface for individual achievement items
 */
export interface Achievement {
  title: string;
  description: string;
}

/**
 * Interface for achievement categories
 */
export interface AchievementCategory {
  title: string;
  achievements: Achievement[];
}

/**
 * Interface for professional experience items
 */
export interface Experience {
  company: string;
  location: string;
  period: string;
  role: string;
  reporting?: string;
  description: string;
  categories: AchievementCategory[];
  technologies: string;
}

/**
 * Main interface for all experience-related content
 */
export interface ExperienceContent {
  experiences: Experience[];
}

/**
 * Experience Service
 *
 * Provides all professional experience data for the application including:
 * - Professional work history
 * - Roles, responsibilities, and achievements
 * - Technology stacks and expertise
 * - Project details and accomplishments
 */
@Injectable({
  providedIn: 'root'
})
export class ExperienceService {
  private contentSubject = new BehaviorSubject<ExperienceContent | null>(null);
  public content$ = this.contentSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadContent();
  }

  private loadContent(): void {
    this.http.get<ExperienceContent>('/assets/data/experience-content.json')
      .pipe(
        tap(content => console.log('Experience content loaded:', content))
      )
      .subscribe({
        next: (content) => this.contentSubject.next(content),
        error: (error) => {
          console.error('Error loading experience content:', error);
          // You could load fallback content here if needed
        }
      });
  }

  /**
   * Get all professional experience data
   */
  getContent(): Observable<ExperienceContent | null> {
    return this.content$;
  }

  /**
   * Get all professional experiences
   */
  getExperiences(): Observable<Experience[]> {
    return this.content$.pipe(
      map(content => content?.experiences || [])
    );
  }

  /**
   * Get experience by company name
   * @param companyName The company name to search for
   * @returns The experience object for the specified company, or undefined if not found
   */
  getExperienceByCompany(companyName: string): Observable<Experience | undefined> {
    return this.content$.pipe(
      map(content => content?.experiences.find(exp => 
        exp.company.toLowerCase().includes(companyName.toLowerCase())
      ))
    );
  }

  /**
   * Get all technologies used across all experiences
   * @returns Array of unique technology names
   */
  getAllTechnologies(): Observable<string[]> {
    return this.content$.pipe(
      map(content => {
        if (!content?.experiences) return [];
        
        const allTechs = content.experiences
          .map(exp => exp.technologies.split(', '))
          .flat()
          .map(tech => tech.trim());
        
        return [...new Set(allTechs)].sort();
      })
    );
  }

  /**
   * Get total years of experience
   * @returns Total years based on experience periods
   */
  getTotalYearsOfExperience(): Observable<number> {
    return this.content$.pipe(
      map(content => {
        if (!content?.experiences) return 0;
        
        // Calculate based on the periods - this is a simplified calculation
        // For a more accurate calculation, you might want to parse the actual dates
        return content.experiences.reduce((total, exp) => {
          const yearMatch = exp.period.match(/(\d+)\+?\s*years?/i);
          return total + (yearMatch ? parseInt(yearMatch[1]) : 0);
        }, 0);
      })
    );
  }

  /**
   * Get achievements by category across all experiences
   * @param categoryName The category name to filter by
   * @returns Array of achievements in the specified category
   */
  getAchievementsByCategory(categoryName: string): Observable<Achievement[]> {
    return this.content$.pipe(
      map(content => {
        if (!content?.experiences) return [];
        
        const achievements: Achievement[] = [];
        content.experiences.forEach(exp => {
          exp.categories.forEach(category => {
            if (category.title.toLowerCase().includes(categoryName.toLowerCase())) {
              achievements.push(...category.achievements);
            }
          });
        });
        
        return achievements;
      })
    );
  }
}
