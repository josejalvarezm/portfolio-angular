import { 
  HttpInterceptorFn,
  HttpRequest, 
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, timeout, finalize } from 'rxjs/operators';
import { environment } from '../../environments/environment';

// Global state for active requests tracking
const activeRequests = new Set<string>();

/**
 * CV API HTTP Interceptor Function
 * 
 * Handles:
 * - Request/Response logging
 * - Global error handling
 * - Request timeouts
 * - Common headers
 * - Performance monitoring
 */
export const cvApiInterceptor: HttpInterceptorFn = (req, next) => {
  // Only intercept API requests
  if (!isApiRequest(req)) {
    return next(req);
  }

  const requestId = generateRequestId();
  const startTime = performance.now();
  
  // Log request type for debugging
  if (environment.debug?.enableApiLogging) {
    const requestType = isInternalApiRequest(req) ? 'INTERNAL' : 'EXTERNAL';
    console.log(`🔗 ${requestType} API Request [${requestId}]: ${req.url}`);
  }
  
  // Enhanced request with appropriate headers based on request type
  const enhancedRequest = enhanceRequest(req, requestId);
  
  logRequest(enhancedRequest, requestId);
  activeRequests.add(requestId);

  return next(enhancedRequest).pipe(
    timeout(environment.api?.timeout || 10000),
    catchError(error => handleError(error, req, requestId, startTime)),
    finalize(() => {
      activeRequests.delete(requestId);
      logRequestCompletion(requestId, startTime);
    })
  );
};

function isApiRequest(req: HttpRequest<unknown>): boolean {
  return req.url.includes('api.d1.worker.{YOUR_DOMAIN}') || 
         req.url.includes('/api/');
}

function isInternalApiRequest(req: HttpRequest<unknown>): boolean {
  // Only consider internal APIs (not external Cloudflare Worker)
  return req.url.includes('/api/') && 
         !req.url.includes('api.d1.worker.{YOUR_DOMAIN}') &&
         !req.url.includes('://');
}

function isExternalApiRequest(req: HttpRequest<unknown>): boolean {
  // External APIs like Cloudflare Worker
  return req.url.includes('api.d1.worker.{YOUR_DOMAIN}') ||
         req.url.startsWith('http://') ||
         req.url.startsWith('https://');
}

function enhanceRequest(req: HttpRequest<unknown>, requestId: string): HttpRequest<unknown> {
  const headers: Record<string, string> = {};

  if (isInternalApiRequest(req)) {
    // Add custom headers only for internal APIs
    headers['Content-Type'] = 'application/json';
    headers['Accept'] = 'application/json';
    headers['X-Request-ID'] = requestId;
    headers['X-Client'] = 'Angular-CV-App';
    headers['X-Version'] = '1.0';
    
    // Add cache control for internal endpoints
    if (req.url.includes('/sections/')) {
      headers['Cache-Control'] = 'public, max-age=300'; // 5 minutes
    }
  } else if (isExternalApiRequest(req)) {
    // For external APIs, only add essential headers to avoid CORS issues
    headers['Accept'] = 'application/json';
    
    // Only add Content-Type if we're sending data
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      headers['Content-Type'] = 'application/json';
    }
  }

  // Only clone and set headers if we have headers to set
  if (Object.keys(headers).length > 0) {
    return req.clone({
      setHeaders: headers
    });
  }

  return req;
}

function handleError(
  error: HttpErrorResponse, 
  originalRequest: HttpRequest<unknown>,
  requestId: string,
  startTime: number
): Observable<never> {
  const duration = performance.now() - startTime;
  
  logError(error, requestId, duration);

  // Categorize errors for better handling
  const errorCategory = categorizeError(error);
  
  // Enhanced error object with additional context
  const enhancedError = {
    ...error,
    requestId,
    duration,
    category: errorCategory,
    originalUrl: originalRequest.url,
    timestamp: new Date().toISOString(),
    retryable: isRetryableError(error)
  };

  // Log to external service in production (if available)
  // (Removed: logToExternalService)

  return throwError(() => enhancedError);
}

function categorizeError(error: HttpErrorResponse | Error): string {
  if (error instanceof HttpErrorResponse) {
    if (error.status === 0) {
      return 'NETWORK_ERROR';
    } else if (error.status >= 400 && error.status < 500) {
      return 'CLIENT_ERROR';
    } else if (error.status >= 500) {
      return 'SERVER_ERROR';
    }
  }
  
  if (error.name === 'TimeoutError' || error.message?.includes('timeout')) {
    return 'TIMEOUT_ERROR';
  }
  
  return 'UNKNOWN_ERROR';
}

function isRetryableError(error: HttpErrorResponse | Error): boolean {
  // Network errors, timeouts, and 5xx errors are retryable
  if (error instanceof HttpErrorResponse) {
    return error.status === 0 || error.status >= 500;
  }
  
  return error.name === 'TimeoutError' || error.message?.includes('timeout') || false;
}

function generateRequestId(): string {
  return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

function logRequest(_req: HttpRequest<unknown>, _requestId: string): void {
  if (environment.debug?.enableApiLogging) {
    // Removed debug logging implementation
    console.groupEnd();
  }
}


function logError(error: HttpErrorResponse, requestId: string, duration: number): void {
  if (environment.debug?.enableApiLogging) {
    console.group(`❌ API Error [${requestId}] - ${duration.toFixed(2)}ms`);
    console.error('Status:', error.status, error.statusText);
    console.error('URL:', error.url);
    console.error('Message:', error.message);
    console.error('Error:', error.error);
    console.groupEnd();
  }
}

function logRequestCompletion(requestId: string, startTime: number): void {
  if (environment.debug?.enablePerformanceLogging) {
    const duration = performance.now() - startTime;
    console.log(`📊 Request completed [${requestId}] in ${duration.toFixed(2)}ms`);
  }
}


/**
 * Get active requests count for monitoring
 */
export function getActiveRequestsCount(): number {
  return activeRequests.size;
}

/**
 * Get active request IDs for debugging
 */
export function getActiveRequestIds(): string[] {
  return Array.from(activeRequests);
}