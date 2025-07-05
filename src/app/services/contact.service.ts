import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, BehaviorSubject, of } from 'rxjs';
import { map, tap, catchError, retry } from 'rxjs/operators';
import { environment } from '../../environments/environment';

/**
 * Interface for contact information
 */
export interface ContactInfo {
  name: string;
  phone?: string; // Made optional since it's not in our API response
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
 * Azure Function API Response interface
 */
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: string;
}

/**
 * Contact Service
 *
 * Provides all contact-related data for the application including:
 * - Personal contact information
 * - Professional contact details
 * - Email configuration
 * - Social media links
 * 
 * Uses Azure Function API in production and local development,
 * with fallback to static JSON in development if API is unavailable.
 */
@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private contentSubject = new BehaviorSubject<ContactContent | null>(null);
  public content$ = this.contentSubject.asObservable();

  private readonly apiUrl = environment.apiUrl;
  private readonly enableFallback = environment.enableApiFallback;

  constructor(private http: HttpClient) {
    this.loadContent();
  }

  private loadContent(): void {
    console.log(`Loading contact content from API: ${this.apiUrl}/contact`);
    console.log(`Fallback enabled: ${this.enableFallback}`);
    
    // Try to load from Azure Function API first
    this.loadFromApi().subscribe({
      next: (content) => {
        if (content) {
          console.log('✅ Contact content loaded from API successfully');
          this.contentSubject.next(content);
        } else if (this.enableFallback) {
          console.warn('⚠️ API returned no data, falling back to static JSON');
          this.loadFromStaticFile();
        } else {
          console.error('❌ API returned no data and fallback is disabled');
        }
      },
      error: (error) => {
        console.error('❌ Error loading contact content from API:', error);
        console.error('Error details:', {
          status: error.status,
          statusText: error.statusText,
          message: error.message,
          url: error.url
        });
        
        if (this.enableFallback) {
          console.log('🔄 Falling back to static JSON file');
          this.loadFromStaticFile();
        } else {
          console.error('❌ API failed and fallback is disabled');
        }
      }
    });
  }

  /**
   * Load contact data from Azure Function API
   */
  private loadFromApi(): Observable<ContactContent | null> {
    return this.http.get<ApiResponse<ContactContent>>(`${this.apiUrl}/contact`).pipe(
      retry(2), // Retry up to 2 times on failure
      map(response => {
        if (response.success && response.data) {
          return response.data;
        }
        return null;
      }),
      catchError((error: HttpErrorResponse) => {
        console.error('API request failed:', error);
        return of(null);
      })
    );
  }

  /**
   * Fallback: Load contact data from static JSON file
   */
  private loadFromStaticFile(): void {
    console.log('📂 Loading contact data from static JSON file: /assets/data/contact-content.json');
    
    this.http.get<ContactContent>('/assets/data/contact-content.json')
      .subscribe({
        next: (content) => {
          console.log('✅ Contact content loaded successfully from static file');
          this.contentSubject.next(content);
        },
        error: (error) => {
          console.error('❌ Error loading contact content from static file:', error);
          console.error('Static file error details:', {
            status: error.status,
            statusText: error.statusText,
            message: error.message,
            url: error.url
          });
          // You could provide default fallback content here if needed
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
      map(content => content?.contactInfo?.phone || '') // Handle optional phone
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

  /**
   * Check if data is loaded from API or static file
   */
  isDataFromApi(): boolean {
    // This could be enhanced to track the actual source
    return !this.enableFallback || environment.production;
  }

  /**
   * Manually refresh contact data (useful for retry scenarios)
   */
  refreshData(): void {
    console.log('🔄 Manually refreshing contact data...');
    this.loadContent();
  }

  /**
   * Force fallback to static file (useful for testing)
   */
  forceFallback(): void {
    console.log('🔧 Forcing fallback to static JSON file');
    this.loadFromStaticFile();
  }

  /**
   * Get data source information for debugging
   */
  getDataSource(): Observable<'api' | 'static' | 'unknown'> {
    return this.content$.pipe(
      map(content => {
        if (!content) return 'unknown';
        return environment.production || !this.enableFallback ? 'api' : 'static';
      })
    );
  }
}
