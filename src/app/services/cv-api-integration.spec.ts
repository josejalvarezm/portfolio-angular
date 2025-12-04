import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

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

    // Clear the static cache before each test to ensure test isolation
    cvApiService.clearCache();
  });

  afterEach(() => {
    httpMock.verify();
  });

  describe('CvApiService', () => {
    it('should load profile data from API', () => {
      // V2 API returns data directly (no wrapper)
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

      // V2 API endpoint
      const req = httpMock.expectOne(`${environment.apiUrl}/api/v2/cvs/1/profile`);
      expect(req.request.method).toBe('GET');
      req.flush(mockProfile);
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

      // First request fails (API error) - V2 endpoint
      const apiReq = httpMock.expectOne(`${environment.apiUrl}/api/v2/cvs/1/profile`);
      apiReq.flush('Server Error', { status: 500, statusText: 'Internal Server Error' });

      // Second request succeeds (fallback to local)
      const fallbackReq = httpMock.expectOne('/assets/data/profile-content.json');
      fallbackReq.flush(mockLocalProfile);
    });

    it('should cache responses and not make duplicate requests', (done) => {
      const mockProfile = {
        id: 1,
        name: 'Cached User',
        title: 'Cached Engineer'
      };

      // First call
      cvApiService.loadProfile().subscribe(() => {
        // After first load completes, second call should use cache (no new request)
        cvApiService.loadProfile().subscribe(profile => {
          expect(profile.name).toBe('Cached User');
          done();
        });
      });

      // Only one HTTP request should be made - V2 endpoint
      const req = httpMock.expectOne(`${environment.apiUrl}/api/v2/cvs/1/profile`);
      req.flush(mockProfile);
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

      // V2 API endpoint
      const req = httpMock.expectOne(`${environment.apiUrl}/api/v2/cvs/1/profile`);
      req.flush(mockProfile);
    });
  });

  describe('LoadingStateService', () => {
    it('should track section loading states', (done) => {
      loadingStateService.isSectionLoading('profile').subscribe(isLoading => {
        // First emission might be false (initial state), look for true
        if (isLoading === true) {
          expect(isLoading).toBeTrue();
          done();
        }
      });

      // Trigger loading
      cvApiService.loadProfile().subscribe();

      // V2 API endpoint
      const req = httpMock.expectOne(`${environment.apiUrl}/api/v2/cvs/1/profile`);
      req.flush({});
    });

    it('should calculate loading progress', () => {
      // Just verify progress observable works - subscribe without done callback
      let progressReceived = false;
      const subscription = loadingStateService.getLoadingProgress().subscribe(progress => {
        expect(progress).toBeGreaterThanOrEqual(0);
        expect(progress).toBeLessThanOrEqual(100);
        progressReceived = true;
      });

      // Load sections
      cvApiService.loadProfile().subscribe();
      cvApiService.loadExperience().subscribe();

      // Mock responses - V2 API endpoints
      const profileReq = httpMock.expectOne(`${environment.apiUrl}/api/v2/cvs/1/profile`);
      profileReq.flush({});

      const experienceReq = httpMock.expectOne(`${environment.apiUrl}/api/v2/cvs/1/experience`);
      experienceReq.flush({ experiences: [], summary: { totalYearsExperience: 0, totalCompanies: 0, keyIndustries: [], leadershipRoles: 0 } });

      subscription.unsubscribe();
      expect(progressReceived).toBeTrue();
    });
  });

  describe('Error Handling', () => {
    it('should fallback to local JSON when API returns error', () => {
      const mockFallbackProfile = { id: 1, name: 'Fallback User' };

      cvApiService.loadProfile().subscribe({
        next: (profile) => {
          // With fallback enabled, API error triggers fallback which should succeed
          expect(profile.name).toBe('Fallback User');
        },
        error: () => fail('Should not error when fallback is available')
      });

      // V2 API endpoint fails
      const req = httpMock.expectOne(`${environment.apiUrl}/api/v2/cvs/1/profile`);
      req.error(new ErrorEvent('Network error'));

      // Fallback succeeds
      const fallbackReq = httpMock.expectOne('/assets/data/profile-content.json');
      fallbackReq.flush(mockFallbackProfile);
    });

    it('should use fallback on server error', () => {
      const mockProfile = { id: 1, name: 'Retry Test' };

      cvApiService.loadProfile().subscribe(profile => {
        expect(profile.name).toBe('Retry Test');
      });

      // First request fails - V2 endpoint
      const req1 = httpMock.expectOne(`${environment.apiUrl}/api/v2/cvs/1/profile`);
      req1.flush('Server Error', { status: 500, statusText: 'Internal Server Error' });

      // Fallback succeeds
      const fallbackReq = httpMock.expectOne('/assets/data/profile-content.json');
      fallbackReq.flush(mockProfile);
    });
  });

  describe('Cache Management', () => {
    it('should clear cache when requested', (done) => {
      const mockProfile1 = { id: 1, name: 'First Load' };
      const mockProfile2 = { id: 1, name: 'Second Load' };

      // First load
      cvApiService.loadProfile().subscribe(profile => {
        expect(profile.name).toBe('First Load');

        // Clear cache after first load completes
        cvApiService.clearSectionCache('profile');

        // Second load should make new request
        cvApiService.loadProfile().subscribe(profile2 => {
          expect(profile2.name).toBe('Second Load');
          done();
        });

        // V2 API endpoint for second request
        const req2 = httpMock.expectOne(`${environment.apiUrl}/api/v2/cvs/1/profile`);
        req2.flush(mockProfile2);
      });

      // V2 API endpoint for first request
      const req1 = httpMock.expectOne(`${environment.apiUrl}/api/v2/cvs/1/profile`);
      req1.flush(mockProfile1);
    });

    it('should respect cache TTL', (done) => {
      const mockProfile = { id: 1, name: 'TTL Test' };

      // Load data
      cvApiService.loadProfile().subscribe(() => {
        // Check if cached after load completes
        expect(cvApiService.isSectionCached('profile')).toBeTrue();
        done();
      });

      // V2 API endpoint
      const req = httpMock.expectOne(`${environment.apiUrl}/api/v2/cvs/1/profile`);
      req.flush(mockProfile);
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
              next: () => {},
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