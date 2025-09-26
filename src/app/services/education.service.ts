import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, switchMap, catchError } from 'rxjs/operators';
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
    this.loadContent();
  }

  private loadContent(): void {
    // Try API first, then fallback to local file, then fallback content
    this.loadFromApi().pipe(
      switchMap(apiContent => {
        if (apiContent) {
          return of(apiContent);
        }
        return this.loadFromFile();
      }),
      switchMap(fileContent => {
        if (fileContent) {
          return of(fileContent);
        }
        return of(this.createFallbackEducationContent());
      }),
      catchError(error => {
        console.error('EducationService: All loading methods failed:', error);
        return of(this.createFallbackEducationContent());
      })
    ).subscribe({
      next: (content) => this.contentSubject.next(content),
      error: (error) => {
        console.error('EducationService: Critical error in loadContent:', error);
        this.contentSubject.next(this.createFallbackEducationContent());
      }
    });
  }

  private loadFromApi(): Observable<EducationContent | null> {
    return this.cvApiService.loadSection('education').pipe(
      map(apiData => {
        if (apiData) {
          return this.transformApiDataToEducationContent(apiData);
        }
        return null;
      }),
      catchError(error => {
        console.error('EducationService: API loading failed:', error);
        return of(null);
      })
    );
  }

  private loadFromFile(): Observable<EducationContent | null> {
    return this.http.get<EducationContent>('/assets/data/education-content.json').pipe(
      catchError(error => {
        console.error('EducationService: File loading failed:', error);
        return of(null);
      })
    );
  }

  private transformApiDataToEducationContent(apiData: unknown): EducationContent {
    // CV API service already extracts json_content, so apiData is the education object directly
    const data = apiData as Record<string, unknown>;
    
    // Handle if it's nested under 'education' key or direct education properties
    const educationData = data['education'] || data;
    const edu = educationData as Record<string, unknown>;
    
    return {
      education: {
        institution: (edu['institution'] as string) || 'Universidad Técnica Federico Santa María',
        degree: (edu['degree'] as string) || 'Engineer in Computer Science',
        location: (edu['location'] as string) || 'Valparaíso, Chile',
        focusAreas: (edu['focusAreas'] as string[]) || [
          'Software Engineering',
          'Distributed Systems',
          'Web Technologies',
          'Database Design'
        ],
        description: (edu['description'] as string) || 
          'Comprehensive engineering program focusing on software development, system architecture, and modern web technologies.'
      }
    };
  }

  private createFallbackEducationContent(): EducationContent {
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
