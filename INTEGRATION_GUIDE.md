# Angular CV API Integration Implementation Guide

## Overview

This guide demonstrates how to update existing components to use the new Cloudflare Workers API integration with on-demand loading, caching, and fallback mechanisms.

## Key Features Implemented

1. **CV API Service** - Central service for all API interactions
2. **Section-specific Loading** - Load only needed sections
3. **Session-based Caching** - Prevent duplicate API calls
4. **Fallback Mechanism** - Graceful degradation to local JSON
5. **Loading State Management** - Reactive loading indicators
6. **Error Handling** - Comprehensive error recovery
7. **HTTP Interceptor** - Request/response transformation
8. **Environment Configuration** - Different settings per environment

## Component Integration Examples

### 1. Profile Component Update

#### Before (Static JSON)
\`\`\`typescript
export class ProfileComponent implements OnInit {
  profileData: ProfileData | null = null;

  constructor(private profileService: ProfileService) {}

  ngOnInit(): void {
    this.profileService.waitForData().then(data => {
      this.profileData = data;
    });
  }
}
\`\`\`

#### After (API Integration)
\`\`\`typescript
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ProfileService } from '../services/profile.service';
import { LoadingStateService } from '../services/loading-state.service';
import { SectionLoadingComponent } from '../components/section-loading/section-loading.component';
import { ProfileData } from '../models/cv-api.interfaces';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, SectionLoadingComponent],
  template: \`
    <div class="profile-container">
      <app-section-loading 
        section="profile"
        [showSkeleton]="true"
        [showSpinner]="false"
        containerClass="card"
        *ngIf="isLoading$ | async">
      </app-section-loading>
      
      <div *ngIf="profileData && !(isLoading$ | async)" class="profile-content">
        <h1>{{ profileData.name }}</h1>
        <h2>{{ profileData.title }}</h2>
        <p>{{ profileData.summary }}</p>
        
        <div class="achievements">
          <h3>Key Achievements</h3>
          <ul>
            <li *ngFor="let achievement of profileData.keyAchievements">
              {{ achievement }}
            </li>
          </ul>
        </div>
      </div>
      
      <div *ngIf="error" class="error-message">
        <p>Unable to load profile data. Please try again later.</p>
        <button (click)="retryLoad()" class="retry-button">Retry</button>
      </div>
    </div>
  \`,
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit, OnDestroy {
  profileData: ProfileData | null = null;
  isLoading$ = this.loadingStateService.isSectionLoading('profile');
  error = false;
  
  private destroy$ = new Subject<void>();

  constructor(
    private profileService: ProfileService,
    private loadingStateService: LoadingStateService
  ) {}

  ngOnInit(): void {
    this.loadProfileData();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadProfileData(): void {
    this.error = false;
    
    // Initialize service to trigger loading if not cached
    this.profileService.initialize();
    
    // Subscribe to profile data
    this.profileService.getProfileData$()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.profileData = data;
          this.error = false;
        },
        error: (error) => {
          console.error('Error loading profile:', error);
          this.error = true;
        }
      });
  }

  retryLoad(): void {
    this.profileService.refreshProfileData()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => console.log('Profile data refreshed'),
        error: (error) => console.error('Retry failed:', error)
      });
  }
}
\`\`\`

### 2. Experience Component with Lazy Loading

\`\`\`typescript
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject, BehaviorSubject } from 'rxjs';
import { takeUntil, switchMap } from 'rxjs/operators';
import { ExperienceService } from '../services/experience.service';
import { LoadingStateService } from '../services/loading-state.service';
import { SectionLoadingComponent } from '../components/section-loading/section-loading.component';
import { ExperienceData, Experience } from '../models/cv-api.interfaces';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, SectionLoadingComponent],
  template: \`
    <div class="experience-container">
      <div class="experience-header">
        <h1>Professional Experience</h1>
        <button 
          (click)="loadExperience()" 
          [disabled]="(isLoading$ | async)"
          class="load-button">
          {{ (isLoading$ | async) ? 'Loading...' : 'Load Experience' }}
        </button>
      </div>

      <app-section-loading 
        section="experience"
        [showSkeleton]="true"
        [loadingMessage]="'Loading your professional experience...'"
        *ngIf="isLoading$ | async">
      </app-section-loading>

      <div *ngIf="experienceData && !(isLoading$ | async)" class="experience-content">
        <div class="experience-summary">
          <h3>{{ experienceData.summary?.totalYearsExperience }} Years Experience</h3>
          <p>{{ experienceData.summary?.totalCompanies }} Companies</p>
        </div>

        <div class="experiences-list">
          <div 
            *ngFor="let experience of experienceData.experiences" 
            class="experience-item"
            (click)="selectExperience(experience)">
            <h3>{{ experience.role }}</h3>
            <h4>{{ experience.company }}</h4>
            <p>{{ experience.period }} | {{ experience.location }}</p>
            <p>{{ experience.description }}</p>
          </div>
        </div>
      </div>
    </div>
  \`,
  styleUrls: ['./experience.component.css']
})
export class ExperienceComponent implements OnInit, OnDestroy {
  experienceData: ExperienceData | null = null;
  isLoading$ = this.loadingStateService.isSectionLoading('experience');
  private selectedExperience$ = new BehaviorSubject<Experience | null>(null);
  
  private destroy$ = new Subject<void>();

  constructor(
    private experienceService: ExperienceService,
    private loadingStateService: LoadingStateService
  ) {}

  ngOnInit(): void {
    // Load experience data automatically
    this.loadExperience();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadExperience(): void {
    this.experienceService.getContent()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.experienceData = data;
      });

    // Initialize loading if not already loaded
    if (!this.experienceData) {
      this.experienceService.initialize();
    }
  }

  selectExperience(experience: Experience): void {
    this.selectedExperience$.next(experience);
    // Could navigate to detailed view or expand inline
  }
}
\`\`\`

### 3. Home Page with Multiple Sections

\`\`\`typescript
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject, combineLatest } from 'rxjs';
import { takeUntil, map } from 'rxjs/operators';
import { HomeContentService } from '../services/home-content.service';
import { CvApiService } from '../services/cv-api.service';
import { LoadingStateService } from '../services/loading-state.service';
import { SectionLoadingComponent } from '../components/section-loading/section-loading.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, SectionLoadingComponent],
  template: \`
    <div class="home-container">
      <!-- Global Loading Indicator -->
      <app-section-loading 
        [showProgress]="true"
        [showMessages]="true"
        containerClass="overlay"
        *ngIf="isInitialLoading$ | async">
      </app-section-loading>

      <!-- Home Content -->
      <div *ngIf="homeContent" class="home-content">
        <!-- Banner Section -->
        <section class="banner">
          <h1>{{ homeContent.banner.heading }}</h1>
          <p>{{ homeContent.banner.description }}</p>
          <div class="banner-buttons">
            <a [routerLink]="homeContent.banner.buttons.primary.route" 
               class="btn btn-primary">
              {{ homeContent.banner.buttons.primary.text }}
            </a>
            <a [routerLink]="homeContent.banner.buttons.secondary.route" 
               class="btn btn-secondary">
              {{ homeContent.banner.buttons.secondary.text }}
            </a>
          </div>
        </section>

        <!-- Features Section -->
        <section class="features">
          <h2>{{ homeContent.features.sectionTitle }}</h2>
          <div class="features-grid">
            <div *ngFor="let feature of homeContent.features.items" class="feature-item">
              <i [class]="'icon-' + feature.icon"></i>
              <h3>{{ feature.title }}</h3>
              <p>{{ feature.description }}</p>
              <a [routerLink]="feature.linkRoute">{{ feature.linkText }}</a>
            </div>
          </div>
        </section>

        <!-- CV Preview Section -->
        <section class="cv-preview">
          <h2>{{ homeContent.cvSection.sectionTitle }}</h2>
          
          <!-- Profile Preview with Individual Loading -->
          <div class="profile-preview">
            <app-section-loading 
              section="profile"
              [showSkeleton]="true"
              *ngIf="isProfileLoading$ | async">
            </app-section-loading>
            
            <div *ngIf="!(isProfileLoading$ | async)" class="profile-content">
              <h3>{{ homeContent.cvSection.profile.cardTitle }}</h3>
              <p>{{ homeContent.cvSection.profile.description }}</p>
            </div>
          </div>

          <!-- Skills Preview with Individual Loading -->
          <div class="skills-preview">
            <app-section-loading 
              section="technologies"
              [showSkeleton]="true"
              *ngIf="isSkillsLoading$ | async">
            </app-section-loading>
            
            <div *ngIf="!(isSkillsLoading$ | async)" class="skills-content">
              <h3>{{ homeContent.cvSection.skills.cardTitle }}</h3>
              <div class="skills-list">
                <span *ngFor="let skill of homeContent.cvSection.skills.currentStack.items" 
                      class="skill-tag">
                  {{ skill }}
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  \`,
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy {
  homeContent: any = null;
  
  isInitialLoading$ = this.loadingStateService.isAnyLoading();
  isProfileLoading$ = this.loadingStateService.isSectionLoading('profile');
  isSkillsLoading$ = this.loadingStateService.isSectionLoading('technologies');
  
  private destroy$ = new Subject<void>();

  constructor(
    private homeContentService: HomeContentService,
    private cvApiService: CvApiService,
    private loadingStateService: LoadingStateService
  ) {}

  ngOnInit(): void {
    this.loadHomeContent();
    this.preloadCriticalSections();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadHomeContent(): void {
    this.homeContentService.content$
      .pipe(takeUntil(this.destroy$))
      .subscribe(content => {
        this.homeContent = content;
      });
  }

  private preloadCriticalSections(): void {
    // Preload profile and technologies for home page
    this.cvApiService.loadProfile().subscribe();
    this.cvApiService.loadTechnologies().subscribe();
  }
}
\`\`\`

## Error Handling Strategy

### 1. Component-level Error Handling
\`\`\`typescript
private loadDataWithErrorHandling(): void {
  this.dataService.loadData()
    .pipe(
      takeUntil(this.destroy$),
      catchError(error => {
        this.handleError(error);
        return of(null); // Return fallback data or null
      })
    )
    .subscribe(data => {
      this.data = data;
    });
}

private handleError(error: any): void {
  if (error.category === 'NETWORK_ERROR') {
    this.errorMessage = 'Network connection failed. Please check your internet connection.';
  } else if (error.category === 'SERVER_ERROR') {
    this.errorMessage = 'Server temporarily unavailable. Please try again later.';
  } else {
    this.errorMessage = 'An unexpected error occurred. Please try refreshing the page.';
  }
  
  this.showError = true;
}
\`\`\`

### 2. Retry Logic
\`\`\`typescript
retryWithExponentialBackoff(): void {
  const retryAttempts = 3;
  
  this.dataService.loadData()
    .pipe(
      retryWhen(errors =>
        errors.pipe(
          scan((acc, error) => {
            if (acc >= retryAttempts) {
              throw error;
            }
            return acc + 1;
          }, 0),
          delay(1000) // 1 second delay between retries
        )
      ),
      takeUntil(this.destroy$)
    )
    .subscribe({
      next: data => this.data = data,
      error: error => this.handleError(error)
    });
}
\`\`\`

## Performance Optimization

### 1. Lazy Loading Sections
\`\`\`typescript
// Only load section when component is visible
@Component({
  template: \`
    <div (click)="loadSectionOnDemand()" 
         [class.loaded]="sectionLoaded">
      <app-section-loading *ngIf="!sectionLoaded"></app-section-loading>
      <div *ngIf="sectionLoaded">{{ sectionData | json }}</div>
    </div>
  \`
})
export class LazyLoadSection {
  sectionLoaded = false;
  sectionData: any = null;

  loadSectionOnDemand(): void {
    if (!this.sectionLoaded) {
      this.cvApiService.loadSection('profile').subscribe(data => {
        this.sectionData = data;
        this.sectionLoaded = true;
      });
    }
  }
}
\`\`\`

### 2. Cache Management
\`\`\`typescript
// Clear cache when needed
clearAllCache(): void {
  this.cvApiService.clearCache();
}

// Clear specific section cache
refreshSection(): void {
  this.cvApiService.clearSectionCache('profile');
  this.cvApiService.loadProfile().subscribe();
}
\`\`\`

## Testing Strategy

### 1. Unit Tests
\`\`\`typescript
describe('ProfileComponent', () => {
  let component: ProfileComponent;
  let fixture: ComponentFixture<ProfileComponent>;
  let mockCvApiService: jasmine.SpyObj<CvApiService>;

  beforeEach(() => {
    const spy = jasmine.createSpyObj('CvApiService', ['loadProfile', 'profile$']);
    
    TestBed.configureTestingModule({
      imports: [ProfileComponent],
      providers: [
        { provide: CvApiService, useValue: spy }
      ]
    });

    fixture = TestBed.createComponent(ProfileComponent);
    component = fixture.componentInstance;
    mockCvApiService = TestBed.inject(CvApiService) as jasmine.SpyObj<CvApiService>;
  });

  it('should load profile data on init', () => {
    const mockProfile = { name: 'Test User', title: 'Developer' };
    mockCvApiService.profile$.and.returnValue(of(mockProfile));
    
    component.ngOnInit();
    
    expect(component.profileData).toEqual(mockProfile);
  });
});
\`\`\`

### 2. Integration Tests
\`\`\`typescript
describe('API Integration', () => {
  it('should fallback to local JSON when API fails', () => {
    // Mock API failure
    const httpClientSpy = jasmine.createSpyObj('HttpClient', ['get']);
    httpClientSpy.get.and.returnValue(throwError('API Error'));
    
    // Test fallback mechanism
    // ... test implementation
  });
});
\`\`\`

## Deployment Checklist

1. ✅ Update environment.prod.ts with correct API URL
2. ✅ Test API endpoints are accessible from production domain
3. ✅ Verify CORS headers are configured correctly
4. ✅ Test fallback mechanism with local JSON files
5. ✅ Validate caching TTL settings for production
6. ✅ Test error handling scenarios
7. ✅ Verify loading states work correctly
8. ✅ Test performance with network throttling
9. ✅ Validate TypeScript compilation without errors
10. ✅ Test on different devices and browsers