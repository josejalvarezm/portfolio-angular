import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, switchMap, tap, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { CvApiService } from './cv-api.service';

/**
 * Interface for education information
 */
export interface Education {
  institution: string;
  degree: string;
  location: string;
  focusAreas: string[];
  description: string;
}

/**
 * Main interface for all education-related content
 */
export interface EducationContent {
  education: Education;
}

/**
 * Education Service
 *
 * Provides all education-related data for the application including:
 * - Academic background
 * - Institutions and degrees
 * - Areas of study and focus
 * - Educational achievements
 */
@Injectable({
  providedIn: 'root'
})
export class EducationService {
  private contentSubject = new BehaviorSubject<EducationContent | null>(null);
  public content$ = this.contentSubject.asObservable();

  constructor(
    private http: HttpClient,
    private cvApiService: CvApiService
  ) {
    this.initializeService();
  }

  private initializeService(): void {
    console.log('🏫 EducationService: Initializing service');
    this.loadContent();
  }

  private loadContent(): void {
    console.log('📚 EducationService: Starting to load education content');
    
    // Try API first, then fallback to local file, then fallback content
    this.loadFromApi().pipe(
      switchMap(apiContent => {
        if (apiContent) {
          console.log('✅ EducationService: Successfully loaded from API');
          return of(apiContent);
        }
        console.log('⚠️ EducationService: API failed, trying local file');
        return this.loadFromFile();
      }),
      switchMap(fileContent => {
        if (fileContent) {
          console.log('✅ EducationService: Successfully loaded from local file');
          return of(fileContent);
        }
        console.log('📋 EducationService: File loading failed, using fallback content');
        return of(this.createFallbackEducationContent());
      }),
      tap(content => {
        console.log('🎯 EducationService: Final content loaded:', content);
      }),
      catchError(error => {
        console.error('❌ EducationService: All loading methods failed:', error);
        return of(this.createFallbackEducationContent());
      })
    ).subscribe({
      next: (content) => this.contentSubject.next(content),
      error: (error) => {
        console.error('❌ EducationService: Critical error in loadContent:', error);
        this.contentSubject.next(this.createFallbackEducationContent());
      }
    });
  }

  private loadFromApi(): Observable<EducationContent | null> {
    console.log('🌐 EducationService: Loading from CV API');
    return this.cvApiService.loadSection('education').pipe(
      map(apiData => {
        if (apiData) {
          return this.transformApiDataToEducationContent(apiData);
        }
        return null;
      }),
      catchError(error => {
        console.error('❌ EducationService: API loading failed:', error);
        return of(null);
      })
    );
  }

  private loadFromFile(): Observable<EducationContent | null> {
    console.log('📁 EducationService: Loading from local file');
    return this.http.get<EducationContent>('/assets/data/education-content.json').pipe(
      catchError(error => {
        console.error('❌ EducationService: File loading failed:', error);
        return of(null);
      })
    );
  }

  private transformApiDataToEducationContent(apiData: any): EducationContent {
    console.log('🔄 EducationService: Transforming API data');
    
    // Transform the EducationData from API to EducationContent expected by the app
    const institution = apiData.institution || {};
    const degree = apiData.degree || {};
    
    return {
      education: {
        institution: institution.name || 'Universidad Técnica Federico Santa María',
        degree: degree.title || 'Engineer in Computer Science',
        location: institution.location || 'Valparaíso, Chile',
        focusAreas: apiData.focusAreas || degree.focusAreas || [
          'Software Engineering',
          'Distributed Systems',
          'Web Technologies',
          'Database Design'
        ],
        description: apiData.description || degree.description || 
          'Comprehensive engineering program focusing on software development, system architecture, and modern web technologies.'
      }
    };
  }

  private createFallbackEducationContent(): EducationContent {
    console.log('📋 EducationService: Creating fallback education content');
    return {
      education: {
        institution: 'Universidad Técnica Federico Santa María',
        degree: 'Engineer in Computer Science',
        location: 'Valparaíso, Chile',
        focusAreas: [
          'Software Engineering',
          'Distributed Systems',
          'Web Technologies',
          'Database Design'
        ],
        description: 'Comprehensive engineering program focusing on software development, system architecture, and modern web technologies.'
      }
    };
  }

  /**
   * Get all education content
   */
  getContent(): Observable<EducationContent | null> {
    return this.content$;
  }

  /**
   * Get education information
   */
  getEducation(): Observable<Education | null> {
    return this.content$.pipe(
      map(content => content?.education || null)
    );
  }

  /**
   * Get focus areas
   */
  getFocusAreas(): Observable<string[]> {
    return this.content$.pipe(
      map(content => content?.education?.focusAreas || [])
    );
  }

  /**
   * Get institution name
   */
  getInstitution(): Observable<string> {
    return this.content$.pipe(
      map(content => content?.education?.institution || '')
    );
  }

  /**
   * Get degree information
   */
  getDegree(): Observable<string> {
    return this.content$.pipe(
      map(content => content?.education?.degree || '')
    );
  }
}
