import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, BehaviorSubject, throwError, of, timer } from 'rxjs';
import { 
  catchError, 
  tap, 
  map, 
  retry, 
  retryWhen, 
  mergeMap, 
  takeUntil,
  finalize 
} from 'rxjs/operators';
import { environment } from '../../environments/environment';
import {
  ApiResponse,
  CvVersionsResponse,
  ProfileData,
  TechnologiesData,
  ExperienceData,
  EducationData,
  ContactData,
  AchievementsData,
  SectionType,
  SectionData,
  LoadingState,
  SectionLoadingStates,
  CachedResponse,
  ApiError,
  ApiErrorResponse
} from '../models/cv-api.interfaces';

/**
 * CV API Service for Cloudflare Workers Integration
 * 
 * Features:
 * - Section-specific loading with caching
 * - Fallback to local JSON files
 * - Retry logic with exponential backoff
 * - Loading state management
 * - Session-based caching
 * - Error handling and recovery
 */
@Injectable({
  providedIn: 'root'
})
export class CvApiService {
  private readonly baseUrl = environment.apiUrl || 'https://api.d1.worker.{YOUR_DOMAIN}';
  private readonly fallbackPath = '/assets/data';
  
  // Cache storage
  private cache = new Map<string, CachedResponse<any>>();
  private readonly DEFAULT_TTL = 15 * 60 * 1000; // 15 minutes
  private readonly SECTION_TTL = {
    profile: 30 * 60 * 1000,     // 30 minutes
    technologies: 20 * 60 * 1000, // 20 minutes
    experience: 25 * 60 * 1000,   // 25 minutes
    education: 60 * 60 * 1000,    // 1 hour
    contact: 45 * 60 * 1000,      // 45 minutes
    achievements: 20 * 60 * 1000  // 20 minutes
  };

  // Loading states
  private loadingStatesSubject = new BehaviorSubject<SectionLoadingStates>({
    profile: { isLoading: false },
    technologies: { isLoading: false },
    experience: { isLoading: false },
    education: { isLoading: false },
    contact: { isLoading: false },
    achievements: { isLoading: false }
  });

  public loadingStates$ = this.loadingStatesSubject.asObservable();

  // Data subjects for reactive updates
  private profileSubject = new BehaviorSubject<ProfileData | null>(null);
  private technologiesSubject = new BehaviorSubject<TechnologiesData | null>(null);
  private experienceSubject = new BehaviorSubject<ExperienceData | null>(null);
  private educationSubject = new BehaviorSubject<EducationData | null>(null);
  private contactSubject = new BehaviorSubject<ContactData | null>(null);
  private achievementsSubject = new BehaviorSubject<AchievementsData | null>(null);

  // Public observables
  public profile$ = this.profileSubject.asObservable();
  public technologies$ = this.technologiesSubject.asObservable();
  public experience$ = this.experienceSubject.asObservable();
  public education$ = this.educationSubject.asObservable();
  public contact$ = this.contactSubject.asObservable();
  public achievements$ = this.achievementsSubject.asObservable();

  constructor(private http: HttpClient) {
    this.initializeService();
  }

  private initializeService(): void {
    // Clear expired cache entries on initialization
    this.clearExpiredCache();
    
    // Set up periodic cache cleanup
    timer(0, 5 * 60 * 1000).subscribe(() => {
      this.clearExpiredCache();
    });
  }

  /**
   * Load CV versions from the API
   */
  loadVersions(): Observable<CvVersionsResponse> {
    const cacheKey = 'cv-versions';
    
    return this.getCachedOrFetch(
      cacheKey,
      () => this.http.get<ApiResponse<CvVersionsResponse>>(`${this.baseUrl}/api/versions`).pipe(
        map(response => response.data),
        catchError(error => this.handleApiError(error, 'cv-data.json', this.parseVersionsFallback))
      ),
      this.DEFAULT_TTL
    );
  }

  /**
   * Load specific CV section with caching and fallback
   */
  loadSection<T extends SectionData>(section: SectionType): Observable<T> {
    const cacheKey = `cv-section-${section}`;
    const endpoint = `${this.baseUrl}/api/cvs/1/sections/${section}`;
    const fallbackFile = `${section}-content.json`;
    
    this.setLoadingState(section, true);
    
    return this.getCachedOrFetch(
      cacheKey,
      () => this.http.get<ApiResponse<T>>(endpoint).pipe(
        map(response => response.data),
        catchError(error => this.handleApiError<T>(error, fallbackFile, data => data as T))
      ),
      this.SECTION_TTL[section] || this.DEFAULT_TTL
    ).pipe(
      tap(data => this.updateSectionData(section, data)),
      finalize(() => this.setLoadingState(section, false))
    );
  }

  /**
   * Load profile section
   */
  loadProfile(): Observable<ProfileData> {
    return this.loadSection<ProfileData>('profile');
  }

  /**
   * Load technologies section
   */
  loadTechnologies(): Observable<TechnologiesData> {
    return this.loadSection<TechnologiesData>('technologies');
  }

  /**
   * Load experience section
   */
  loadExperience(): Observable<ExperienceData> {
    return this.loadSection<ExperienceData>('experience');
  }

  /**
   * Load education section
   */
  loadEducation(): Observable<EducationData> {
    return this.loadSection<EducationData>('education');
  }

  /**
   * Load contact section
   */
  loadContact(): Observable<ContactData> {
    return this.loadSection<ContactData>('contact');
  }

  /**
   * Load achievements section
   */
  loadAchievements(): Observable<AchievementsData> {
    return this.loadSection<AchievementsData>('achievements');
  }

  /**
   * Preload all sections for better performance
   */
  preloadAllSections(): void {
    const sections: SectionType[] = ['profile', 'technologies', 'experience', 'education', 'contact', 'achievements'];
    
    sections.forEach(section => {
      this.loadSection(section).subscribe({
        next: () => console.log(`Preloaded ${section} section`),
        error: (error) => console.warn(`Failed to preload ${section} section:`, error)
      });
    });
  }

  /**
   * Clear all cached data
   */
  clearCache(): void {
    this.cache.clear();
    console.log('CV API cache cleared');
  }

  /**
   * Clear specific section cache
   */
  clearSectionCache(section: SectionType): void {
    const cacheKey = `cv-section-${section}`;
    this.cache.delete(cacheKey);
    console.log(`Cache cleared for section: ${section}`);
  }

  /**
   * Refresh specific section (bypass cache)
   */
  refreshSection<T extends SectionData>(section: SectionType): Observable<T> {
    this.clearSectionCache(section);
    return this.loadSection<T>(section);
  }

  /**
   * Get loading state for specific section
   */
  getSectionLoadingState(section: SectionType): Observable<LoadingState> {
    return this.loadingStates$.pipe(
      map(states => states[section])
    );
  }

  /**
   * Check if section is loaded and cached
   */
  isSectionCached(section: SectionType): boolean {
    const cacheKey = `cv-section-${section}`;
    const cached = this.cache.get(cacheKey);
    return cached ? !this.isCacheExpired(cached) : false;
  }

  // Private helper methods

  private getCachedOrFetch<T>(
    cacheKey: string,
    fetchFn: () => Observable<T>,
    ttl: number
  ): Observable<T> {
    const cached = this.cache.get(cacheKey);
    
    if (cached && !this.isCacheExpired(cached)) {
      console.log(`Cache hit for: ${cacheKey}`);
      return of(cached.data);
    }

    console.log(`Cache miss for: ${cacheKey}, fetching...`);
    
    return fetchFn().pipe(
      tap(data => {
        this.cache.set(cacheKey, {
          data,
          timestamp: new Date(),
          ttl
        });
      }),
      retryWhen(errors =>
        errors.pipe(
          mergeMap((error, index) => {
            const retryAttempt = index + 1;
            if (retryAttempt > 3) {
              return throwError(error);
            }
            
            const delay = Math.pow(2, retryAttempt) * 1000; // Exponential backoff
            console.log(`Retry attempt ${retryAttempt} for ${cacheKey} in ${delay}ms`);
            return timer(delay);
          })
        )
      )
    );
  }

  private handleApiError<T>(
    error: HttpErrorResponse,
    fallbackFile: string,
    parser: (data: any) => T
  ): Observable<T> {
    console.error('API Error:', error);
    
    if (environment.enableApiFallback) {
      console.log(`Falling back to local file: ${fallbackFile}`);
      
      return this.http.get(`${this.fallbackPath}/${fallbackFile}`).pipe(
        map(data => parser(data)),
        catchError(fallbackError => {
          console.error('Fallback failed:', fallbackError);
          return throwError(this.createApiError(
            'FALLBACK_FAILED',
            `Both API and fallback failed for ${fallbackFile}`,
            { apiError: error, fallbackError }
          ));
        })
      );
    }
    
    return throwError(this.createApiError(
      error.status?.toString() || 'UNKNOWN_ERROR',
      error.message || 'An unknown error occurred',
      error
    ));
  }

  private createApiError(code: string, message: string, details?: any): ApiError {
    return {
      code,
      message,
      details,
      timestamp: new Date().toISOString()
    };
  }

  private setLoadingState(section: SectionType, isLoading: boolean, error?: string): void {
    const currentStates = this.loadingStatesSubject.value;
    const updatedStates = {
      ...currentStates,
      [section]: {
        isLoading,
        error,
        lastUpdated: isLoading ? undefined : new Date()
      }
    };
    this.loadingStatesSubject.next(updatedStates);
  }

  private updateSectionData<T extends SectionData>(section: SectionType, data: T): void {
    switch (section) {
      case 'profile':
        this.profileSubject.next(data as ProfileData);
        break;
      case 'technologies':
        this.technologiesSubject.next(data as TechnologiesData);
        break;
      case 'experience':
        this.experienceSubject.next(data as ExperienceData);
        break;
      case 'education':
        this.educationSubject.next(data as EducationData);
        break;
      case 'contact':
        this.contactSubject.next(data as ContactData);
        break;
      case 'achievements':
        this.achievementsSubject.next(data as AchievementsData);
        break;
    }
  }

  private isCacheExpired(cached: CachedResponse<any>): boolean {
    const now = new Date().getTime();
    const cacheTime = cached.timestamp.getTime();
    return (now - cacheTime) > cached.ttl;
  }

  private clearExpiredCache(): void {
    const now = new Date().getTime();
    const expiredKeys: string[] = [];
    
    this.cache.forEach((cached, key) => {
      if (this.isCacheExpired(cached)) {
        expiredKeys.push(key);
      }
    });
    
    expiredKeys.forEach(key => this.cache.delete(key));
    
    if (expiredKeys.length > 0) {
      console.log(`Cleared ${expiredKeys.length} expired cache entries`);
    }
  }

  private parseVersionsFallback(data: any): CvVersionsResponse {
    // Fallback parser for cv-data.json
    return {
      versions: [{
        id: 1,
        version: '1.0',
        description: 'Current CV Version',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }]
    };
  }
}