import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, of } from 'rxjs';
import { map, catchError, retry, timeout } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { CvApiService } from './cv-api.service';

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

  constructor(
    private http: HttpClient,
    private cvApiService: CvApiService
  ) {
    this.loadContent();
  }

  private loadContent(): void {
    console.log('🌐 ContactService: Starting to load content');
    // Try to load from CV API first, fallback to local JSON
    this.loadFromApi().subscribe({
      next: (content) => {
        console.log('✅ ContactService: Successfully loaded content from API');
        this.contentSubject.next(content);
      },
      error: (error) => {
        console.warn('❌ ContactService: API loading failed, falling back to local JSON:', error);
        this.loadFromStaticFile();
      }
    });
  }

  private loadFromApi(): Observable<ContactContent> {
    console.log('🌐 ContactService: Loading data from contact API endpoint');
    
    // Load from dedicated contact endpoint - json_content is already extracted by CV API service
    return this.cvApiService.loadContact().pipe(
      map((contactData) => {
        console.log('🔗 ContactService: Contact content received:', !!contactData);
        console.log('🔍 ContactService: Content structure:', contactData);
        
        if (contactData) {
          // Transform the API data to match the expected ContactContent interface
          const content = contactData as any;
          console.log('🔄 ContactService: Transforming API data to ContactContent format');
          
          return this.transformApiDataToContactContent(content);
        } else {
          console.warn('⚠️ ContactService: No content received from API, using fallback');
          return this.createFallbackContactContent();
        }
      })
    );
  }

  private transformApiDataToContactContent(apiData: any): ContactContent {
    console.log('🔄 ContactService: Transforming API data');
    
    // Transform the ContactData from API to ContactContent expected by the app
    const personalInfo = apiData.personalInfo || {};
    const contactMethods = apiData.contactMethods || [];
    
    const emailContact = contactMethods.find((method: any) => method.type === 'email');
    const linkedinContact = contactMethods.find((method: any) => method.type === 'linkedin');
    
    return {
      contactInfo: {
        name: personalInfo.name || 'José Joaquín Álvarez Muñoz',
        email: emailContact?.value || personalInfo.email || '{YOUR_EMAIL}',
        linkedin: linkedinContact?.value || 'https://www.linkedin.com/in/jose-joaquin-alvarez-munoz-5330b72a',
        availability: personalInfo.availability || apiData.preferences?.workArrangement || 'Available for opportunities',
        residency: personalInfo.location || 'Surrey, UK',
        address: personalInfo.location || 'Surrey, UK'
      },
      emailDefaults: {
        subject: 'Professional Inquiry',
        body: `Hello ${personalInfo.name || 'José'},\n\nI found your profile and would like to discuss...`
      }
    };
  }

  private createFallbackContactContent(): ContactContent {
    console.log('📋 ContactService: Creating fallback contact content');
    return {
      contactInfo: {
        name: 'José Joaquín Álvarez Muñoz',
        email: '{YOUR_EMAIL}',
        linkedin: 'https://www.linkedin.com/in/jose-joaquin-alvarez-munoz-5330b72a',
        availability: 'Available for opportunities',
        residency: 'Surrey, UK',
        address: 'Surrey, UK'
      },
      emailDefaults: {
        subject: 'Professional Inquiry',
        body: 'Hello José,\n\nI found your profile and would like to discuss...'
      }
    };
  }

  /**
   * Fallback: Load contact data from static JSON file
   */
  private loadFromStaticFile(): void {
    this.http.get<ContactContent>('/assets/data/contact-content.json')
      .subscribe({
        next: (content) => {
          this.contentSubject.next(content);
        },
        error: () => {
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
    this.loadContent();
  }

  /**
   * Force fallback to static file (useful for testing)
   */
  forceFallback(): void {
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
