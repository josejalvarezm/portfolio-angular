import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, map, take, filter } from 'rxjs';
import { CvApiService } from './cv-api.service';
import { ProfileData } from '../models/cv-api.interfaces';

/**
 * Profile Service - Updated for Cloudflare Workers API Integration
 * 
 * This service now acts as a facade over the CvApiService for profile-specific operations
 * while maintaining backward compatibility with existing components.
 */
@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  private profileDataSubject = new BehaviorSubject<ProfileData | null>(null);
  
  constructor(private cvApiService: CvApiService) {
    this.initializeService();
  }

  private initializeService(): void {
    // Subscribe to profile data from CV API service
    this.cvApiService.profile$.subscribe(profileData => {
      this.profileDataSubject.next(profileData);
    });
  }

  /**
   * Load profile data from API with caching and fallback
   */
  loadProfileData(): Observable<ProfileData> {
    return this.cvApiService.loadProfile();
  }

  /**
   * Get profile data as Observable for reactive components
   */
  getProfileData$(): Observable<ProfileData | null> {
    return this.profileDataSubject.asObservable();
  }

  /**
   * Get current profile data synchronously (for backward compatibility)
   */
  getProfileData(): ProfileData | null {
    return this.profileDataSubject.value;
  }

  /**
   * Wait for profile data to be loaded (for backward compatibility)
   * @returns Promise that resolves when profile data is available
   */
  async waitForData(): Promise<ProfileData> {
    const currentData = this.profileDataSubject.value;
    if (currentData) {
      return currentData;
    }

    // Load data if not already loaded
    if (!this.cvApiService.isSectionCached('profile')) {
      this.cvApiService.loadProfile().subscribe();
    }

    // Wait for data to be available
    return this.profileDataSubject.pipe(
      filter((data): data is ProfileData => data !== null),
      take(1)
    ).toPromise() as Promise<ProfileData>;
  }

  /**
   * Refresh profile data (bypass cache)
   */
  refreshProfileData(): Observable<ProfileData> {
    return this.cvApiService.refreshSection<ProfileData>('profile');
  }

  /**
   * Get loading state for profile section
   */
  getLoadingState(): Observable<boolean> {
    return this.cvApiService.getSectionLoadingState('profile').pipe(
      map(state => state.isLoading)
    );
  }

  /**
   * Check if profile data is currently loading
   */
  isLoading(): Observable<boolean> {
    return this.getLoadingState();
  }

  /**
   * Get specific profile fields for convenience
   */
  getName(): Observable<string> {
    return this.getProfileData$().pipe(
      map(profile => profile?.name || '')
    );
  }

  getTitle(): Observable<string> {
    return this.getProfileData$().pipe(
      map(profile => profile?.title || '')
    );
  }

  getEmail(): Observable<string> {
    return this.getProfileData$().pipe(
      map(profile => profile?.email || '')
    );
  }

  getSummary(): Observable<string> {
    return this.getProfileData$().pipe(
      map(profile => profile?.summary || '')
    );
  }

  getKeyAchievements(): Observable<string[]> {
    return this.getProfileData$().pipe(
      map(profile => profile?.keyAchievements || [])
    );
  }

  getProfessionalDifferentiators(): Observable<string[]> {
    return this.getProfileData$().pipe(
      map(profile => profile?.professionalDifferentiators || [])
    );
  }

  getPortfolioProject(): Observable<ProfileData['portfolioProject']> {
    return this.getProfileData$().pipe(
      map(profile => profile?.portfolioProject)
    );
  }

  /**
   * Initialize profile data loading (call this from components)
   */
  initialize(): void {
    if (!this.profileDataSubject.value && !this.cvApiService.isSectionCached('profile')) {
      this.loadProfileData().subscribe({
        next: (data) => console.log('Profile data loaded successfully'),
        error: (error) => console.error('Failed to load profile data:', error)
      });
    }
  }
}
