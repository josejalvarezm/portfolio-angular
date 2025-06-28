import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, tap } from 'rxjs/operators';

/**
 * Interface for contact information
 */
export interface ContactInfo {
  name: string;
  phone: string;
  email: string;
  linkedin: string;
  availability: string;
  residency: string;
  address: string;
}

/**
 * Interface for email defaults
 */
export interface EmailDefaults {
  subject: string;
  body: string;
}

/**
 * Main interface for all contact-related content
 */
export interface ContactContent {
  contactInfo: ContactInfo;
  emailDefaults: EmailDefaults;
}

/**
 * Contact Service
 *
 * Provides all contact-related data for the application including:
 * - Personal contact information
 * - Professional contact details
 * - Email configuration
 * - Social media links
 */
@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private contentSubject = new BehaviorSubject<ContactContent | null>(null);
  public content$ = this.contentSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadContent();
  }

  private loadContent(): void {
    this.http.get<ContactContent>('/assets/data/contact-content.json')
      .pipe(
        tap(content => console.log('Contact content loaded:', content))
      )
      .subscribe({
        next: (content) => this.contentSubject.next(content),
        error: (error) => {
          console.error('Error loading contact content:', error);
          // You could load fallback content here if needed
        }
      });
  }

  /**
   * Get all contact content
   */
  getContent(): Observable<ContactContent | null> {
    return this.content$;
  }

  /**
   * Get contact information
   */
  getContactInfo(): Observable<ContactInfo | null> {
    return this.content$.pipe(
      map(content => content?.contactInfo || null)
    );
  }

  /**
   * Get email defaults for composing emails
   */
  getEmailDefaults(): Observable<EmailDefaults | null> {
    return this.content$.pipe(
      map(content => content?.emailDefaults || null)
    );
  }

  /**
   * Get primary email address
   */
  getEmail(): Observable<string> {
    return this.content$.pipe(
      map(content => content?.contactInfo?.email || '')
    );
  }

  /**
   * Get phone number
   */
  getPhone(): Observable<string> {
    return this.content$.pipe(
      map(content => content?.contactInfo?.phone || '')
    );
  }

  /**
   * Get LinkedIn URL
   */
  getLinkedIn(): Observable<string> {
    return this.content$.pipe(
      map(content => content?.contactInfo?.linkedin || '')
    );
  }

  /**
   * Generate mailto link with default subject and body
   */
  generateMailtoLink(): Observable<string> {
    return this.content$.pipe(
      map(content => {
        if (!content) return '';
        
        const email = content.contactInfo.email;
        const subject = content.emailDefaults.subject;
        const body = content.emailDefaults.body;

        return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      })
    );
  }
}
