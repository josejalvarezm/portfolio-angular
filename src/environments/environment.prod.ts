export const environment = {
  production: true,
  // Disable Lit development mode for production builds
  litDevMode: false,
  // API Configuration
  apiUrl: 'https://mycv-function-app-dea8gdh2g3bge6fe.westeurope-01.azurewebsites.net/api', // Production Azure Functions URL
  // Enable fallback in production for resilience (fallback to static JSON if API fails)
  enableApiFallback: true
};
