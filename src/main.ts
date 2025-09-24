import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { environment } from './environments/environment';

// Configure Lit development mode based on environment
// This affects Clarity Design System components that use Lit
if (typeof window !== 'undefined') {
  (window as typeof window & { litDevMode?: boolean }).litDevMode = environment.litDevMode;
}

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
