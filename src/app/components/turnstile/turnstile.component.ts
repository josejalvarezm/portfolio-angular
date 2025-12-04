import { Component, OnInit, OnDestroy, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TurnstileService } from '../../services/turnstile.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

/**
 * Turnstile CAPTCHA Component
 * Renders Cloudflare Turnstile widget and emits token changes
 */
@Component({
    selector: 'app-turnstile',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="turnstile-wrapper">
      <div
        id="cf-turnstile"
        class="cf-turnstile"
        [attr.data-size]="size"
        [attr.data-theme]="theme"
      ></div>
      <div *ngIf="error" class="turnstile-error">{{ error }}</div>
    </div>
  `,
    styles: [
        `
      .turnstile-wrapper {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }

      .cf-turnstile {
        margin: 1rem 0;
      }

      .turnstile-error {
        color: #d73a49;
        font-size: 0.875rem;
        margin-top: 0.25rem;
      }

      /* Dark theme support */
      :host-context(.dark-theme) .cf-turnstile {
        filter: invert(0.93);
      }
    `,
    ],
})
export class TurnstileComponent implements OnInit, OnDestroy {
    @Input() theme: 'light' | 'dark' = 'light';
    @Input() size: 'normal' | 'compact' = 'normal';
    @Output() tokenChange = new EventEmitter<string | null>();
    @Output() ready = new EventEmitter<void>();

    error: string | null = null;
    private destroy$ = new Subject<void>();

    constructor(private turnstileService: TurnstileService) { }

    ngOnInit(): void {
        this.initializeTurnstile();
    }

    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
    }

    /**
     * Initialize Turnstile widget
     */
    private initializeTurnstile(): void {
        // Wait for Turnstile service to be ready
        this.turnstileService
            .isReady()
            .pipe(takeUntil(this.destroy$))
            .subscribe((isReady) => {
                if (isReady) {
                    this.renderWidget();
                }
            });

        // Also try immediately in case Turnstile is already loaded
        if ((window as unknown as { turnstile?: unknown }).turnstile) {
            this.renderWidget();
        }
    }

    /**
     * Render the Turnstile widget
     */
    private renderWidget(): void {
        this.turnstileService.render('cf-turnstile', this.theme).catch((err) => {
            this.error = 'Failed to load Turnstile. Please refresh the page.';
            console.error('Turnstile render error:', err);
        });

        // Listen for token changes
        this.turnstileService
            .getToken$()
            .pipe(takeUntil(this.destroy$))
            .subscribe((token) => {
                this.tokenChange.emit(token);
                if (!token) {
                    this.error = null; // Clear error when token is cleared
                }
            });

        // Emit ready event
        this.ready.emit();
    }

    /**
     * Reset the widget
     */
    reset(): void {
        this.turnstileService.reset('cf-turnstile');
    }

    /**
     * Get current token
     */
    getToken(): string | null {
        return this.turnstileService.getToken();
    }

    /**
     * Check if token is valid
     */
    isTokenValid(): boolean {
        return this.turnstileService.isTokenValid();
    }
}
