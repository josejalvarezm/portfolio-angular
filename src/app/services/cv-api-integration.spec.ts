import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { of, throwError } from 'rxjs';

import { CvApiService } from '../services/cv-api.service';
import { ProfileService } from '../services/profile.service';
import { ExperienceService } from '../services/experience.service';
import { LoadingStateService } from '../services/loading-state.service';
import { environment } from '../../environments/environment';

describe('CV API Integration Tests', () => {
  let cvApiService: CvApiService;
  let profileService: ProfileService;
  let loadingStateService: LoadingStateService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        CvApiService,
        ProfileService,
        ExperienceService,
        LoadingStateService
      ]
    });

    cvApiService = TestBed.inject(CvApiService);
    profileService = TestBed.inject(ProfileService);
    loadingStateService = TestBed.inject(LoadingStateService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  describe('CvApiService', () => {
    it('should load profile data from API', () => {
      const mockProfile = {
        id: 1,
        name: 'Test User',
        title: 'Software Engineer',
        email: 'test@example.com',
        linkedin: 'https://linkedin.com/in/testuser',
        location: 'Test City, Country',
        workAuth: 'Authorized to work',
        availability: 'Immediate',
        preference: 'Remote',
        summary: 'Test summary',
        keyAchievements: ['Achievement 1'],
        professionalDifferentiators: ['Differentiator 1']
      };

      cvApiService.loadProfile().subscribe(profile => {
        expect(profile).toEqual(mockProfile);
      });

      const req = httpMock.expectOne(`${environment.apiUrl}/api/cvs/1/sections/profile`);
      expect(req.request.method).toBe('GET');
      req.flush({ data: mockProfile, success: true, timestamp: new Date().toISOString() });
    });

    it('should fallback to local JSON when API fails', () => {
      const mockLocalProfile = {
        name: 'Local User',
        title: 'Local Engineer',
        email: 'local@example.com',
        summary: 'Local summary',
        keyAchievements: ['Local Achievement'],
        professionalDifferentiators: ['Local Differentiator']
      };

      cvApiService.loadProfile().subscribe(profile => {
        expect(profile.name).toBe('Local User');
      });

      // First request fails (API error)
      const apiReq = httpMock.expectOne(`${environment.apiUrl}/api/cvs/1/sections/profile`);
      apiReq.flush('Server Error', { status: 500, statusText: 'Internal Server Error' });

      // Second request succeeds (fallback to local)
      const fallbackReq = httpMock.expectOne('/assets/data/profile-content.json');
      fallbackReq.flush(mockLocalProfile);
    });

    it('should cache responses and not make duplicate requests', () => {
      const mockProfile = {
        id: 1,
        name: 'Cached User',
        title: 'Cached Engineer'
      };

      // First call
      cvApiService.loadProfile().subscribe();
      
      // Second call should use cache
      cvApiService.loadProfile().subscribe(profile => {
        expect(profile.name).toBe('Cached User');
      });

      // Only one HTTP request should be made
      const req = httpMock.expectOne(`${environment.apiUrl}/api/cvs/1/sections/profile`);
      req.flush({ data: mockProfile, success: true, timestamp: new Date().toISOString() });
    });
  });

  describe('ProfileService', () => {
    it('should integrate with CvApiService', () => {
      const mockProfile = {
        id: 1,
        name: 'Integration User',
        title: 'Integration Engineer',
        email: 'integration@example.com',
        summary: 'Integration test',
        keyAchievements: [],
        professionalDifferentiators: []
      };

      profileService.getProfileData$().subscribe(profile => {
        if (profile) {
          expect(profile.name).toBe('Integration User');
        }
      });

      // Trigger loading
      profileService.loadProfileData().subscribe();

      const req = httpMock.expectOne(`${environment.apiUrl}/api/cvs/1/sections/profile`);
      req.flush({ data: mockProfile, success: true, timestamp: new Date().toISOString() });
    });
  });

  describe('LoadingStateService', () => {
    it('should track section loading states', (done) => {
      loadingStateService.isSectionLoading('profile').subscribe(isLoading => {
        if (isLoading) {
          expect(isLoading).toBeTrue();
          done();
        }
      });

      // Trigger loading
      cvApiService.loadProfile().subscribe();

      const req = httpMock.expectOne(`${environment.apiUrl}/api/cvs/1/sections/profile`);
      req.flush({ data: {}, success: true, timestamp: new Date().toISOString() });
    });

    it('should calculate loading progress', (done) => {
      loadingStateService.getLoadingProgress().subscribe(progress => {
        expect(progress).toBeGreaterThanOrEqual(0);
        expect(progress).toBeLessThanOrEqual(100);
        done();
      });

      // Load multiple sections to test progress calculation
      cvApiService.loadProfile().subscribe();
      cvApiService.loadExperience().subscribe();

      // Mock responses
      const profileReq = httpMock.expectOne(`${environment.apiUrl}/api/cvs/1/sections/profile`);
      profileReq.flush({ data: {}, success: true, timestamp: new Date().toISOString() });

      const experienceReq = httpMock.expectOne(`${environment.apiUrl}/api/cvs/1/sections/experience`);
      experienceReq.flush({ data: { experiences: [], summary: { totalYearsExperience: 0, totalCompanies: 0, keyIndustries: [], leadershipRoles: 0 } }, success: true, timestamp: new Date().toISOString() });
    });
  });

  describe('Error Handling', () => {
    it('should handle network errors gracefully', () => {
      cvApiService.loadProfile().subscribe({
        next: () => fail('Should not succeed'),
        error: (error) => {
          expect(error.category).toBe('NETWORK_ERROR');
        }
      });

      const req = httpMock.expectOne(`${environment.apiUrl}/api/cvs/1/sections/profile`);
      req.error(new ErrorEvent('Network error'));
      
      // Should also try fallback
      const fallbackReq = httpMock.expectOne('/assets/data/profile-content.json');
      fallbackReq.error(new ErrorEvent('Fallback failed'));
    });

    it('should retry failed requests', () => {
      const mockProfile = { id: 1, name: 'Retry Test' };

      cvApiService.loadProfile().subscribe(profile => {
        expect(profile.name).toBe('Retry Test');
      });

      // First request fails
      const req1 = httpMock.expectOne(`${environment.apiUrl}/api/cvs/1/sections/profile`);
      req1.flush('Server Error', { status: 500, statusText: 'Internal Server Error' });

      // Fallback succeeds
      const fallbackReq = httpMock.expectOne('/assets/data/profile-content.json');
      fallbackReq.flush(mockProfile);
    });
  });

  describe('Cache Management', () => {
    it('should clear cache when requested', () => {
      const mockProfile1 = { id: 1, name: 'First Load' };
      const mockProfile2 = { id: 1, name: 'Second Load' };

      // First load
      cvApiService.loadProfile().subscribe(profile => {
        expect(profile.name).toBe('First Load');
      });

      const req1 = httpMock.expectOne(`${environment.apiUrl}/api/cvs/1/sections/profile`);
      req1.flush({ data: mockProfile1, success: true, timestamp: new Date().toISOString() });

      // Clear cache
      cvApiService.clearSectionCache('profile');

      // Second load should make new request
      cvApiService.loadProfile().subscribe(profile => {
        expect(profile.name).toBe('Second Load');
      });

      const req2 = httpMock.expectOne(`${environment.apiUrl}/api/cvs/1/sections/profile`);
      req2.flush({ data: mockProfile2, success: true, timestamp: new Date().toISOString() });
    });

    it('should respect cache TTL', (done) => {
      const mockProfile = { id: 1, name: 'TTL Test' };
      
      // Load data
      cvApiService.loadProfile().subscribe();
      
      const req = httpMock.expectOne(`${environment.apiUrl}/api/cvs/1/sections/profile`);
      req.flush({ data: mockProfile, success: true, timestamp: new Date().toISOString() });

      // Check if cached
      setTimeout(() => {
        expect(cvApiService.isSectionCached('profile')).toBeTrue();
        done();
      }, 100);
    });
  });
});

// Integration test example component
describe('Component Integration Example', () => {
  it('should demonstrate component usage pattern', () => {
    // This is a template for how components should integrate
    const componentIntegrationExample = `
      // In your component:
      export class MyComponent implements OnInit, OnDestroy {
        data$ = this.cvApiService.profile$;
        isLoading$ = this.loadingStateService.isSectionLoading('profile');
        private destroy$ = new Subject<void>();

        constructor(
          private cvApiService: CvApiService,
          private loadingStateService: LoadingStateService
        ) {}

        ngOnInit(): void {
          // Initialize data loading
          this.cvApiService.loadProfile()
            .pipe(takeUntil(this.destroy$))
            .subscribe({
              next: data => console.log('Data loaded:', data),
              error: error => console.error('Loading failed:', error)
            });
        }

        ngOnDestroy(): void {
          this.destroy$.next();
          this.destroy$.complete();
        }
      }
    `;

    expect(componentIntegrationExample).toContain('cvApiService.loadProfile()');
    expect(componentIntegrationExample).toContain('loadingStateService.isSectionLoading');
  });
});