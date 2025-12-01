export const environment = {
  production: false,
  // Keep Lit in development mode for development builds
  litDevMode: true,
  
  // Cloudflare Turnstile Configuration
  turnstileSiteKey: '0x4AAAAAABnPdw0_KCfMbdbR',
  
  // Cloudflare Workers API Configuration - Single worker for all CV data
  apiUrl: 'https://api.d1.worker.{YOUR_DOMAIN}',
  
  // Fallback configuration
  enableApiFallback: true,
  fallbackPath: '/assets/data',
  
  // API Request Configuration
  api: {
    timeout: 10000, // 10 seconds
    retryAttempts: 3,
    retryDelay: 1000, // 1 second base delay
    enableCache: true,
    fallbackToLocal: true
  },
  
  // Caching Configuration
  cache: {
    defaultTtl: 15 * 60 * 1000, // 15 minutes
    maxEntries: 50,
    sectionSpecificTtl: {
      profile: 30 * 60 * 1000,     // 30 minutes - less frequent changes
      technologies: 20 * 60 * 1000, // 20 minutes - moderate changes
      experience: 25 * 60 * 1000,   // 25 minutes - occasional updates
      education: 60 * 60 * 1000,    // 1 hour - rare changes
      contact: 45 * 60 * 1000,      // 45 minutes - infrequent changes
      achievements: 20 * 60 * 1000  // 20 minutes - moderate updates
    }
  },
  
  // Development specific settings
  debug: {
    enableApiLogging: true,
    enableCacheLogging: true,
    enablePerformanceLogging: true
  }
};
