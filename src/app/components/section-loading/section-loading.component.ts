import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { LoadingStateService } from '../../services/loading-state.service';
import { SectionType } from '../../models/cv-api.interfaces';

/**
 * Section Loading Component
 * 
 * Reusable component for displaying loading states for CV sections.
 * Can be used for individual sections or as a global loading indicator.
 */
@Component({
  selector: 'app-section-loading',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="loading-container" [ngClass]="containerClass" *ngIf="shouldShow">
      <!-- Skeleton Loading for Section -->
      <div *ngIf="showSkeleton && !showSpinner" class="skeleton-container">
        <div class="skeleton-header" [style.width.%]="skeletonConfig.headerWidth"></div>
        <div class="skeleton-content">
          <div 
            *ngFor="let line of skeletonLines" 
            class="skeleton-line" 
            [style.width.%]="line.width"
            [style.height.px]="line.height">
          </div>
        </div>
      </div>

      <!-- Spinner Loading -->
      <div *ngIf="showSpinner" class="spinner-container">
        <div class="spinner" [ngClass]="spinnerSize"></div>
        <div *ngIf="loadingMessage" class="loading-message">
          {{ loadingMessage }}
        </div>
      </div>

      <!-- Progress Bar -->
      <div *ngIf="showProgress && progressValue !== null" class="progress-container">
        <div class="progress-bar">
          <div 
            class="progress-fill" 
            [style.width.%]="progressValue"
            [ngClass]="progressClass">
          </div>
        </div>
        <div class="progress-text">{{ progressValue | number:'1.0-0' }}% Complete</div>
      </div>

      <!-- Loading Messages -->
      <div *ngIf="showMessages && loadingMessages.length > 0" class="messages-container">
        <div 
          *ngFor="let message of loadingMessages" 
          class="loading-message-item">
          <span class="message-dot"></span>
          {{ message }}
        </div>
      </div>
    </div>
  `,
  styles: [`
    .loading-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 1rem;
      min-height: 60px;
    }

    .loading-container.overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: rgba(255, 255, 255, 0.9);
      z-index: 10;
      backdrop-filter: blur(2px);
    }

    .loading-container.inline {
      position: relative;
      background-color: transparent;
    }

    .loading-container.card {
      background-color: #f8f9fa;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    /* Skeleton Loading Styles */
    .skeleton-container {
      width: 100%;
      max-width: 400px;
    }

    .skeleton-header {
      height: 24px;
      background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
      background-size: 200% 100%;
      animation: skeleton-loading 1.5s infinite;
      border-radius: 4px;
      margin-bottom: 1rem;
    }

    .skeleton-content {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .skeleton-line {
      background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
      background-size: 200% 100%;
      animation: skeleton-loading 1.5s infinite;
      border-radius: 4px;
    }

    @keyframes skeleton-loading {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }

    /* Spinner Styles */
    .spinner-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1rem;
    }

    .spinner {
      border: 3px solid #f3f3f3;
      border-top: 3px solid #007bff;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    .spinner.small {
      width: 24px;
      height: 24px;
      border-width: 2px;
    }

    .spinner.medium {
      width: 40px;
      height: 40px;
    }

    .spinner.large {
      width: 60px;
      height: 60px;
      border-width: 4px;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .loading-message {
      color: #6c757d;
      font-size: 0.9rem;
      text-align: center;
    }

    /* Progress Bar Styles */
    .progress-container {
      width: 100%;
      max-width: 300px;
    }

    .progress-bar {
      width: 100%;
      height: 8px;
      background-color: #e9ecef;
      border-radius: 4px;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      background-color: #007bff;
      transition: width 0.3s ease;
      border-radius: 4px;
    }

    .progress-fill.success {
      background-color: #28a745;
    }

    .progress-fill.warning {
      background-color: #ffc107;
    }

    .progress-fill.error {
      background-color: #dc3545;
    }

    .progress-text {
      text-align: center;
      font-size: 0.8rem;
      color: #6c757d;
      margin-top: 0.5rem;
    }

    /* Messages Styles */
    .messages-container {
      width: 100%;
      max-width: 400px;
    }

    .loading-message-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.25rem 0;
      font-size: 0.85rem;
      color: #6c757d;
    }

    .message-dot {
      width: 6px;
      height: 6px;
      background-color: #007bff;
      border-radius: 50%;
      animation: pulse 1.5s ease-in-out infinite;
    }

    @keyframes pulse {
      0% { opacity: 1; }
      50% { opacity: 0.5; }
      100% { opacity: 1; }
    }

    /* Responsive Design */
    @media (max-width: 768px) {
      .loading-container {
        padding: 0.75rem;
      }
      
      .skeleton-container,
      .progress-container,
      .messages-container {
        max-width: 100%;
      }
    }
  `]
})
export class SectionLoadingComponent implements OnInit, OnDestroy {
  @Input() section?: SectionType;
  @Input() showSkeleton = false;
  @Input() showSpinner = true;
  @Input() showProgress = false;
  @Input() showMessages = false;
  @Input() loadingMessage?: string;
  @Input() containerClass = 'inline';
  @Input() spinnerSize = 'medium';
  @Input() skeletonConfig = {
    headerWidth: 60,
    lines: [
      { width: 100, height: 16 },
      { width: 85, height: 16 },
      { width: 92, height: 16 }
    ]
  };

  isLoading$ = new Observable<boolean>();
  progressValue: number | null = null;
  progressClass = '';
  loadingMessages: string[] = [];
  skeletonLines: Array<{ width: number; height: number }> = [];
  shouldShow = false;

  private destroy$ = new Subject<void>();

  constructor(private loadingStateService: LoadingStateService) {}

  ngOnInit(): void {
    this.initializeSkeletonLines();
    this.setupLoadingState();
    this.setupProgressTracking();
    this.setupMessages();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initializeSkeletonLines(): void {
    this.skeletonLines = this.skeletonConfig.lines;
  }

  private setupLoadingState(): void {
    if (this.section) {
      // Track specific section loading
      this.isLoading$ = this.loadingStateService.isSectionLoading(this.section);
      this.isLoading$
        .pipe(takeUntil(this.destroy$))
        .subscribe(loading => {
          this.shouldShow = loading;
          if (!this.loadingMessage && loading) {
            this.loadingMessage = this.loadingStateService.getSectionLoadingMessage(this.section!);
          }
        });
    } else {
      // Track global loading
      this.isLoading$ = this.loadingStateService.isAnyLoading();
      this.isLoading$
        .pipe(takeUntil(this.destroy$))
        .subscribe(loading => {
          this.shouldShow = loading;
        });
    }
  }

  private setupProgressTracking(): void {
    if (this.showProgress) {
      this.loadingStateService.getLoadingProgress()
        .pipe(takeUntil(this.destroy$))
        .subscribe((progress: number) => {
          this.progressValue = progress;
          this.updateProgressClass(progress);
        });
    }
  }

  private setupMessages(): void {
    if (this.showMessages) {
      this.loadingStateService.getLoadingMessages()
        .pipe(takeUntil(this.destroy$))
        .subscribe((messages: string[]) => {
          this.loadingMessages = messages;
        });
    }
  }

  private updateProgressClass(progress: number): void {
    if (progress >= 100) {
      this.progressClass = 'success';
    } else if (progress >= 75) {
      this.progressClass = '';
    } else if (progress >= 50) {
      this.progressClass = 'warning';
    } else {
      this.progressClass = '';
    }
  }
}