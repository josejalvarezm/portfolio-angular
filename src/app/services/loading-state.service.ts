import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';
import { CvApiService } from './cv-api.service';
import { SectionType, LoadingState } from '../models/cv-api.interfaces';

/**
 * Loading State Management Service
 * 
 * Centralized service for managing loading states across the application.
 * Provides reactive loading states for individual sections and global loading state.
 */
@Injectable({
  providedIn: 'root'
})
export class LoadingStateService {
  private globalLoadingSubject = new BehaviorSubject<boolean>(false);
  private loadingMessagesSubject = new BehaviorSubject<string[]>([]);

  constructor(private cvApiService: CvApiService) { }

  /**
   * Get loading state for a specific section
   */
  getSectionLoadingState(section: SectionType): Observable<LoadingState> {
    return this.cvApiService.getSectionLoadingState(section);
  }

  /**
   * Check if a specific section is loading
   */
  isSectionLoading(section: SectionType): Observable<boolean> {
    return this.getSectionLoadingState(section).pipe(
      map(state => state.isLoading)
    );
  }

  /**
   * Check if any section is loading
   */
  isAnyLoading(): Observable<boolean> {
    return this.cvApiService.loadingStates$.pipe(
      map(states => Object.values(states).some(state => state.isLoading))
    );
  }

  /**
   * Get all loading sections
   */
  getLoadingSections(): Observable<SectionType[]> {
    return this.cvApiService.loadingStates$.pipe(
      map(states => {
        const loadingSections: SectionType[] = [];
        (Object.keys(states) as SectionType[]).forEach(section => {
          if (states[section].isLoading) {
            loadingSections.push(section);
          }
        });
        return loadingSections;
      })
    );
  }

  /**
   * Get loading progress as percentage
   */
  getLoadingProgress(): Observable<number> {
    return this.cvApiService.loadingStates$.pipe(
      map(states => {
        const sections = Object.keys(states) as SectionType[];
        const totalSections = sections.length;
        const loadedSections = sections.filter(section =>
          !states[section].isLoading && states[section].lastUpdated
        ).length;

        return totalSections > 0 ? (loadedSections / totalSections) * 100 : 0;
      })
    );
  }

  /**
   * Set global loading state
   */
  setGlobalLoading(loading: boolean): void {
    this.globalLoadingSubject.next(loading);
  }

  /**
   * Get global loading state
   */
  getGlobalLoading(): Observable<boolean> {
    return this.globalLoadingSubject.asObservable();
  }

  /**
   * Add loading message
   */
  addLoadingMessage(message: string): void {
    const currentMessages = this.loadingMessagesSubject.value;
    this.loadingMessagesSubject.next([...currentMessages, message]);
  }

  /**
   * Remove loading message
   */
  removeLoadingMessage(message: string): void {
    const currentMessages = this.loadingMessagesSubject.value;
    this.loadingMessagesSubject.next(
      currentMessages.filter(msg => msg !== message)
    );
  }

  /**
   * Clear all loading messages
   */
  clearLoadingMessages(): void {
    this.loadingMessagesSubject.next([]);
  }

  /**
   * Get loading messages
   */
  getLoadingMessages(): Observable<string[]> {
    return this.loadingMessagesSubject.asObservable();
  }

  /**
   * Get loading state summary for debugging
   */
  getLoadingSummary(): Observable<{
    anyLoading: boolean;
    loadingSections: SectionType[];
    progress: number;
    messages: string[];
  }> {
    return combineLatest([
      this.isAnyLoading(),
      this.getLoadingSections(),
      this.getLoadingProgress(),
      this.getLoadingMessages()
    ]).pipe(
      map(([anyLoading, loadingSections, progress, messages]) => ({
        anyLoading,
        loadingSections,
        progress,
        messages
      }))
    );
  }

  /**
   * Get section loading states for debugging
   */
  getAllLoadingStates(): Observable<Record<SectionType, LoadingState>> {
    return this.cvApiService.loadingStates$;
  }

  /**
   * Get human-readable section name
   */
  getSectionDisplayName(section: SectionType): string {
    const displayNames: Record<SectionType, string> = {
      home: 'Home',
      profile: 'Profile Information',
      technologies: 'Technical Skills',
      experience: 'Work Experience',
      education: 'Education & Certifications',
      contact: 'Contact Information',
      achievements: 'Key Achievements'
    };

    return displayNames[section] || section;
  }

  /**
   * Get loading message for section
   */
  getSectionLoadingMessage(section: SectionType): string {
    return `Loading ${this.getSectionDisplayName(section)}...`;
  }

  /**
   * Start loading with message
   */
  startLoadingWithMessage(section: SectionType): void {
    this.addLoadingMessage(this.getSectionLoadingMessage(section));
  }

  /**
   * Stop loading with message
   */
  stopLoadingWithMessage(section: SectionType): void {
    this.removeLoadingMessage(this.getSectionLoadingMessage(section));
  }
}