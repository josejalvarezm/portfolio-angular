import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../environments/environment';

interface TurnstileRenderOptions {
    sitekey: string;
    theme?: 'light' | 'dark';
    callback?: (token: string) => void;
    'error-callback'?: () => void;
    'expired-callback'?: () => void;
    'timeout-callback'?: () => void;
}

interface TurnstileApi {
    render: (selector: string, options: TurnstileRenderOptions) => string | undefined;
    reset: (widgetId: string) => void;
}

/**
 * Turnstile Service
 * Manages Cloudflare Turnstile CAPTCHA token generation and verification
 */
@Injectable({
    providedIn: 'root',
})
export class TurnstileService {
    private turnstileReady$ = new BehaviorSubject<boolean>(false);
    private tokenSubject = new BehaviorSubject<string | null>(null);

    // Site key from Cloudflare - should be set via environment or config
    private siteKey = environment.turnstileSiteKey || '';

    constructor(private http: HttpClient) {
        this.initializeTurnstile();
    }

    /**
     * Initialize Turnstile - wait for window.turnstile to be available
     */
    private initializeTurnstile(): void {
        // Check if Turnstile script is already loaded
        if ((window as unknown as { turnstile?: unknown }).turnstile) {
            this.turnstileReady$.next(true);
            return;
        }

        // Poll until Turnstile is available
        const checkTurnstile = setInterval(() => {
            if ((window as unknown as { turnstile?: unknown }).turnstile) {
                clearInterval(checkTurnstile);
                this.turnstileReady$.next(true);
            }
        }, 100);

        // Timeout after 10 seconds
        setTimeout(() => {
            clearInterval(checkTurnstile);
        }, 10000);
    }

    /**
     * Get Turnstile site key
     */
    getSiteKey(): string {
        return this.siteKey;
    }

    /**
     * Check if Turnstile is ready
     */
    isReady(): Observable<boolean> {
        return this.turnstileReady$.asObservable();
    }

    /**
     * Get current token
     */
    getToken(): string | null {
        return this.tokenSubject.value;
    }

    /**
     * Set token (called by Turnstile widget)
     */
    setToken(token: string): void {
        this.tokenSubject.next(token);
    }

    /**
     * Clear token
     */
    clearToken(): void {
        this.tokenSubject.next(null);
    }

    /**
     * Reset Turnstile widget (useful for forms)
     */
    reset(containerId = 'cf-turnstile'): void {
        try {
            const turnstile = (window as unknown as { turnstile?: { reset: (id: string) => void } }).turnstile;
            if (turnstile) {
                // Find the container element
                const container = document.getElementById(containerId);
                if (container) {
                    // Get widget ID from container's data attribute
                    const widgetId = (container as unknown as { __turnstile__?: { response?: string } }).__turnstile__?.response;
                    if (widgetId !== undefined) {
                        turnstile.reset(widgetId);
                    }
                }
            }
            this.clearToken();
        } catch (error) {
            console.error('Error resetting Turnstile:', error);
        }
    }

    /**
     * Render Turnstile widget
     */
    render(containerId = 'cf-turnstile', theme: 'light' | 'dark' = 'light'): Promise<void> {
        return new Promise((resolve, reject) => {
            const turnstile = (window as unknown as { turnstile?: TurnstileApi }).turnstile;
            if (!turnstile) {
                reject(new Error('Turnstile is not loaded'));
                return;
            }

            const container = document.getElementById(containerId);
            if (!container) {
                reject(new Error(`Container element with ID "${containerId}" not found`));
                return;
            }

            try {
                turnstile.render(`#${containerId}`, {
                    sitekey: this.siteKey,
                    theme: theme,
                    callback: (token: string) => this.setToken(token),
                    'error-callback': () => {
                        console.error('Turnstile error');
                        this.clearToken();
                    },
                    'expired-callback': () => {
                        console.warn('Turnstile token expired');
                        this.clearToken();
                    },
                    'timeout-callback': () => {
                        console.warn('Turnstile timeout');
                        this.clearToken();
                    },
                });
                resolve();
            } catch (error) {
                reject(error);
            }
        });
    }

    /**
     * Verify token on the server
     * Sends token to backend for verification
     */
    verifyToken(token: string): Observable<VerificationResponse> {
        const headers = new HttpHeaders({
            'Content-Type': 'application/json',
        });

        return this.http.post<VerificationResponse>(
            `${environment.apiUrl}/verify-turnstile`,
            { token },
            { headers }
        );
    }

    /**
     * Get token (observable)
     */
    getToken$(): Observable<string | null> {
        return this.tokenSubject.asObservable();
    }

    /**
     * Check if token is valid (not null and not empty)
     */
    isTokenValid(): boolean {
        return !!this.tokenSubject.value;
    }
}

/**
 * Server verification response
 */
export interface VerificationResponse {
    success: boolean;
    challenge_ts?: string;
    hostname?: string;
    error_codes?: string[];
}
