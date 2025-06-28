import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, tap } from 'rxjs/operators';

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

  constructor(private http: HttpClient) {
    this.loadContent();
  }

  private loadContent(): void {
    this.http.get<EducationContent>('/assets/data/education-content.json')
      .pipe(
        tap(content => console.log('Education content loaded:', content))
      )
      .subscribe({
        next: (content) => this.contentSubject.next(content),
        error: (error) => {
          console.error('Error loading education content:', error);
          // You could load fallback content here if needed
        }
      });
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
