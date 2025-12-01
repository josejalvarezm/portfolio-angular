export const environment = {
  production: true,
  // Disable Lit development mode for production builds
  litDevMode: false,
  
  // Cloudflare Turnstile Configuration
  turnstileSiteKey: '0x4AAAAAABnPdw0_KCfMbdbR',
  
  // Cloudflare Workers API Configuration - Single worker for all CV data
  apiUrl: 'https://api.d1.worker.{YOUR_DOMAIN}',
  
  // Fallback configuration - critical for production resilience
  enableApiFallback: true,
  fallbackPath: '/assets/data',
  
  // API Request Configuration
  api: {
    timeout: 8000, // 8 seconds - shorter for production
    retryAttempts: 2, // Fewer retries in production
    retryDelay: 2000, // 2 second base delay
    enableCache: true,
    fallbackToLocal: true
  },
  
  // Caching Configuration - longer TTL in production
  cache: {
    defaultTtl: 30 * 60 * 1000, // 30 minutes
    maxEntries: 100,
    sectionSpecificTtl: {
      profile: 60 * 60 * 1000,     // 1 hour
      technologies: 45 * 60 * 1000, // 45 minutes
      experience: 60 * 60 * 1000,   // 1 hour
      education: 2 * 60 * 60 * 1000, // 2 hours
      contact: 90 * 60 * 1000,      // 1.5 hours
      achievements: 45 * 60 * 1000  // 45 minutes
    }
  },
  
  // Production specific settings
  debug: {
    enableApiLogging: false,
    enableCacheLogging: false,
    enablePerformanceLogging: false
  }
};
