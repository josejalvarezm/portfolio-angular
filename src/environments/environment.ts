export const environment = {
  production: false,
  // Keep Lit in development mode for development builds
  litDevMode: true,
  // API Configuration
  apiUrl: 'http://localhost:7071/api', // Local Azure Functions
  // Fallback to static assets if API is unavailable
  enableApiFallback: true
};
