export const environment = {
  production: true,
  // Disable Lit development mode for production builds
  litDevMode: false,
  // API Configuration
  apiUrl: 'https://your-azure-function-app.azurewebsites.net/api', // Production Azure Functions URL
  // Disable fallback in production (should always use API)
  enableApiFallback: false
};
