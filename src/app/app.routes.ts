import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { 
    path: 'home', 
    loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent)
    // Resolver disabled - causes unnecessary API calls to all services
  },
  { 
    path: 'profile', 
    loadComponent: () => import('./components/profile/profile.component').then(m => m.ProfileComponent)
  },
  { 
    path: 'technologies', 
    loadComponent: () => import('./components/technologies/technologies.component').then(m => m.TechnologiesComponent)
  },
  { 
    path: 'experience', 
    loadComponent: () => import('./components/experience/experience.component').then(m => m.ExperienceComponent)
  },
  { 
    path: 'education', 
    loadComponent: () => import('./components/education/education.component').then(m => m.EducationComponent)
  },  
  {    
    path: 'contact', 
    loadComponent: () => import('./components/contact/contact.component').then(m => m.ContactComponent)
  },
  { 
    path: 'compact-cv', 
    loadComponent: () => import('./components/compact-cv/compact-cv.component').then(m => m.CompactCvComponent)
  },
  // Hidden pages - not accessible via navigation
  // { 
  //   path: 'about-project', 
  //   loadComponent: () => import('./components/about-project/about-project.component').then(m => m.AboutProjectComponent)
  // },  
  // { 
  //   path: 'development-story', 
  //   loadComponent: () => import('./components/development-story/development-story.component').then(m => m.DevelopmentStoryComponent),
  //   title: 'Project Insights - Jose Alvarez'
  // },
  { path: '**', redirectTo: 'home' }
];
