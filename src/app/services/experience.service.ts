import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, map, take, filter } from 'rxjs';
import { CvApiService } from './cv-api.service';
import { ExperienceData, Experience, Achievement } from '../models/cv-api.interfaces';

/**
 * Experience Service - Updated for Cloudflare Workers API Integration
 *
 * This service now acts as a facade over the CvApiService for experience-specific operations
 * while maintaining backward compatibility with existing components.
 */
@Injectable({
  providedIn: 'root'
})
export class ExperienceService {
  private experienceDataSubject = new BehaviorSubject<ExperienceData | null>(null);
  public content$ = this.experienceDataSubject.asObservable();

  constructor(private cvApiService: CvApiService) {
    this.initializeService();
  }

  private initializeService(): void {
    console.log('🌐 ExperienceService: Initializing and loading experience data');
    
    // Subscribe to experience data from CV API service
    this.cvApiService.experience$.subscribe(experienceData => {
      console.log('🔗 ExperienceService: Experience data received:', !!experienceData);
      this.experienceDataSubject.next(experienceData);
    });

    // Trigger the initial load of experience data
    this.loadContent().subscribe({
      next: (experienceData) => {
        console.log('✅ ExperienceService: Experience data loaded successfully');
      },
      error: (error) => {
        console.error('❌ ExperienceService: Failed to load experience data:', error);
      }
    });
  }

  /**
   * Load experience data from API with caching and fallback
   */
  loadContent(): Observable<ExperienceData> {
    return this.cvApiService.loadExperience();
  }

  /**
   * Get all professional experience data
   */
  getContent(): Observable<ExperienceData | null> {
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
          .map(exp => exp.technologies || [])
          .flat()
          .map(tech => tech.trim());

        return [...new Set(allTechs)].sort();
      })
    );
  }

  /**
   * Get total years of experience from API summary
   * @returns Total years from the API data
   */
  getTotalYearsOfExperience(): Observable<number> {
    return this.content$.pipe(
      map(content => content?.summary?.totalYearsExperience || 0)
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

  /**
   * Get experience summary data
   */
  getExperienceSummary(): Observable<ExperienceData['summary'] | undefined> {
    return this.content$.pipe(
      map(content => content?.summary)
    );
  }

  /**
   * Get current role/most recent experience
   */
  getCurrentRole(): Observable<Experience | undefined> {
    return this.content$.pipe(
      map(content => {
        if (!content?.experiences?.length) return undefined;
        // Assuming experiences are ordered with most recent first
        return content.experiences[0];
      })
    );
  }

  /**
   * Get experiences by industry
   */
  getExperiencesByIndustry(): Observable<{[industry: string]: Experience[]}> {
    return this.content$.pipe(
      map(content => {
        if (!content?.experiences) return {};
        
        const byIndustry: {[industry: string]: Experience[]} = {};
        content.experiences.forEach(exp => {
          // This would need to be enhanced based on how industry data is stored
          const industry = 'Technology'; // Default or derive from company data
          if (!byIndustry[industry]) {
            byIndustry[industry] = [];
          }
          byIndustry[industry].push(exp);
        });
        
        return byIndustry;
      })
    );
  }

  /**
   * Refresh experience data (bypass cache)
   */
  refreshExperienceData(): Observable<ExperienceData> {
    return this.cvApiService.refreshSection<ExperienceData>('experience');
  }

  /**
   * Get loading state for experience section
   */
  getLoadingState(): Observable<boolean> {
    return this.cvApiService.getSectionLoadingState('experience').pipe(
      map(state => state.isLoading)
    );
  }

  /**
   * Wait for experience data to be loaded
   */
  async waitForData(): Promise<ExperienceData> {
    const currentData = this.experienceDataSubject.value;
    if (currentData) {
      return currentData;
    }

    // Load data if not already loaded
    if (!this.cvApiService.isSectionCached('experience')) {
      this.cvApiService.loadExperience().subscribe();
    }

    // Wait for data to be available
    return this.experienceDataSubject.pipe(
      filter((data): data is ExperienceData => data !== null),
      take(1)
    ).toPromise() as Promise<ExperienceData>;
  }

  /**
   * Initialize experience data loading
   */
  initialize(): void {
    if (!this.experienceDataSubject.value && !this.cvApiService.isSectionCached('experience')) {
      this.loadContent().subscribe({
        next: (data) => console.log('Experience data loaded successfully'),
        error: (error) => console.error('Failed to load experience data:', error)
      });
    }
  }
}
