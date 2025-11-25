import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, BehaviorSubject, throwError, of, timer } from 'rxjs';
import { 
  catchError, 
  tap, 
  map, 
  retryWhen, 
  mergeMap,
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
  HomeData,
  SectionType,
  SectionData,
  LoadingState,
  SectionLoadingStates,
  CachedResponse,
  ApiError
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
  
  // Cache storage - use static to persist across service instances
  private static cache = new Map<string, CachedResponse<Record<string, unknown>>>();
  private readonly DEFAULT_TTL = 15 * 60 * 1000; // 15 minutes
  private readonly SECTION_TTL = {
    profile: 30 * 60 * 1000,     // 30 minutes
    technologies: 20 * 60 * 1000, // 20 minutes
    experience: 25 * 60 * 1000,   // 25 minutes
    education: 60 * 60 * 1000,    // 1 hour
    contact: 45 * 60 * 1000,      // 45 minutes
    achievements: 20 * 60 * 1000, // 20 minutes
    home: 10 * 60 * 1000         // 10 minutes (shorter cache for home content)
  };

  // Loading states
  private loadingStatesSubject = new BehaviorSubject<SectionLoadingStates>({
    profile: { isLoading: false },
    technologies: { isLoading: false },
    experience: { isLoading: false },
    education: { isLoading: false },
    contact: { isLoading: false },
    achievements: { isLoading: false },
    home: { isLoading: false }
  });

  public loadingStates$ = this.loadingStatesSubject.asObservable();

  // Data subjects for reactive updates
  private profileSubject = new BehaviorSubject<ProfileData | null>(null);
  private technologiesSubject = new BehaviorSubject<TechnologiesData | null>(null);
  private experienceSubject = new BehaviorSubject<ExperienceData | null>(null);
  private educationSubject = new BehaviorSubject<EducationData | null>(null);
  private contactSubject = new BehaviorSubject<ContactData | null>(null);
  private achievementsSubject = new BehaviorSubject<AchievementsData | null>(null);
  private homeSubject = new BehaviorSubject<HomeData | null>(null);

  // Public observables
  public profile$ = this.profileSubject.asObservable();
  public technologies$ = this.technologiesSubject.asObservable();
  public experience$ = this.experienceSubject.asObservable();
  public education$ = this.educationSubject.asObservable();
  public contact$ = this.contactSubject.asObservable();
  public achievements$ = this.achievementsSubject.asObservable();
  public home$ = this.homeSubject.asObservable();

  constructor(private http: HttpClient) {
    this.initializeService();
  }

  private initializeService(): void {
    // Clear expired cache entries on initialization
    this.clearExpiredCache();
    
    // Set up periodic cache cleanup (every 10 minutes)
    timer(10 * 60 * 1000, 10 * 60 * 1000).subscribe(() => {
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
   * Uses V2 API endpoints (normalized tables) for most sections
   * Home and achievements use V1 API (JSON blob storage)
   */
  loadSection<T extends SectionData>(section: SectionType): Observable<T> {
    const cacheKey = `cv-section-${section}`;
    
    // V1 sections: home and achievements use JSON blob storage
    const v1Sections: SectionType[] = ['home', 'achievements'];
    const isV1 = v1Sections.includes(section);
    
    // V1: JSON blob with json_content wrapper, V2: normalized tables with direct data
    const endpoint = isV1 
      ? `${this.baseUrl}/api/cvs/1/sections/${section}`
      : `${this.baseUrl}/api/v2/cvs/1/${section}`;
    const fallbackFile = `${section}-content.json`;
    
    this.setLoadingState(section, true);
    
    return this.getCachedOrFetch(
      cacheKey,
      () => this.http.get<unknown>(endpoint).pipe(
        map(response => {
          if (isV1) {
            // V1 API returns { json_content: ... } - may be string or already-parsed object
            const v1Response = response as { json_content?: string | object };
            if (v1Response.json_content) {
              // If it's a string, parse it; if already an object, use directly
              if (typeof v1Response.json_content === 'string') {
                return JSON.parse(v1Response.json_content) as T;
              }
              return v1Response.json_content as T;
            }
          }
          // V2 API returns data directly
          return response as T;
        }),
        catchError(error => {
          console.error(`API Error for ${section}:`, error);
          return this.handleApiError<T>(error, fallbackFile, data => data as T);
        })
      ),
      this.SECTION_TTL[section] || this.DEFAULT_TTL
    ).pipe(
      tap(data => {
        this.updateSectionData(section, data);
      }),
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
    return this.loadSection<ExperienceData>('experience').pipe(
      map(data => this.normalizeExperienceData(data))
    );
  }

  /**
   * Normalize experience data to ensure technologies is always an array
   */
  private normalizeExperienceData(data: ExperienceData): ExperienceData {
    if (!data || !data.experiences) {
      return data;
    }

    return {
      ...data,
      experiences: data.experiences.map(exp => ({
        ...exp,
        technologies: this.normalizeStringArray(exp.technologies)
      }))
    };
  }

  /**
   * Convert string or array to array of strings
   */
  private normalizeStringArray(value: string | string[]): string[] {
    if (Array.isArray(value)) {
      return value;
    }
    
    if (typeof value === 'string') {
      return value.split(',').map(item => item.trim()).filter(item => item.length > 0);
    }
    
    return [];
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
   * Load home section
   */
  loadHome(): Observable<HomeData> {
    return this.loadSection<HomeData>('home');
  }

  /**
   * Preload all sections for better performance
   */
  preloadAllSections(): void {
    const sections: SectionType[] = ['profile', 'technologies', 'experience', 'education', 'contact', 'achievements', 'home'];
    
    sections.forEach(section => {
      this.loadSection(section).subscribe({
        next: () => { /* Preload success */ },
        error: (error) => console.warn(`Failed to preload ${section} section:`, error)
      });
    });
  }

  /**
   * Clear all cached data
   */
  clearCache(): void {
    CvApiService.cache.clear();
  }

  /**
   * Clear specific section cache
   */
  clearSectionCache(section: SectionType): void {
    const cacheKey = `cv-section-${section}`;
    CvApiService.cache.delete(cacheKey);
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
    const cached = CvApiService.cache.get(cacheKey);
    return cached ? !this.isCacheExpired(cached) : false;
  }

  // Private helper methods

  private getCachedOrFetch<T>(
    cacheKey: string,
    fetchFn: () => Observable<T>,
    ttl: number
  ): Observable<T> {
    const cached = CvApiService.cache.get(cacheKey);
    
    if (cached && !this.isCacheExpired(cached)) {
      return of(cached.data as T);
    }
    
    return fetchFn().pipe(
      tap(data => {
        CvApiService.cache.set(cacheKey, {
          data: data as Record<string, unknown>,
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
            return timer(delay);
          })
        )
      )
    );
  }

  private handleApiError<T>(
    error: HttpErrorResponse,
    fallbackFile: string,
    parser: (data: unknown) => T
  ): Observable<T> {
    console.error('API Error:', error);
    
    if (environment.enableApiFallback) {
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
      { status: error.status, statusText: error.statusText, url: error.url }
    ));
  }

  private createApiError(code: string, message: string, details?: Record<string, unknown>): ApiError {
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
        // Normalize experience data before emitting to subscribers
        const normalizedData = this.normalizeExperienceData(data as ExperienceData);
        this.experienceSubject.next(normalizedData);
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
      case 'home':
        this.homeSubject.next(data as HomeData);
        break;
    }
  }

  private isCacheExpired(cached: CachedResponse<Record<string, unknown>>): boolean {
    const now = new Date().getTime();
    const cacheTime = cached.timestamp.getTime();
    return (now - cacheTime) > cached.ttl;
  }

  private clearExpiredCache(): void {
    const expiredKeys: string[] = [];
    
    CvApiService.cache.forEach((cached: CachedResponse<Record<string, unknown>>, key: string) => {
      if (this.isCacheExpired(cached)) {
        expiredKeys.push(key);
      }
    });
    
    expiredKeys.forEach(key => CvApiService.cache.delete(key));
    
    // Only log errors/warnings in production
  }

  private parseVersionsFallback(): CvVersionsResponse {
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