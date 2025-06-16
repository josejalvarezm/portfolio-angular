import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule, ClrModalModule } from '@clr/angular';
import {
  ClarityIcons,
  codeIcon,
  gridViewIcon,
  layersIcon,
  cloudIcon,
  buildingIcon,
  mobileIcon,
  moonIcon,
  boltIcon,
  accessibility1Icon,
  searchIcon,
  shieldCheckIcon,
  calendarIcon,
  refreshIcon,
  lightbulbIcon,
  successStandardIcon,
  heartIcon,
  worldIcon,
  popOutIcon,  infoCircleIcon,
  userIcon,
  cogIcon,
  twoWayArrowsIcon,
  timesCircleIcon,
  mapIcon,
  targetIcon,
  historyIcon,
  eyeIcon,
  envelopeIcon,
  clockIcon,
  timesIcon,
  checkIcon
} from '@cds/core/icon';

@Component({
  selector: 'app-about-project',
  standalone: true,
  imports: [CommonModule, ClarityModule, ClrModalModule],
  templateUrl: './about-project.component.html',
  styleUrl: './about-project.component.css'
})
export class AboutProjectComponent {
  constructor() {    // Register the icons
    ClarityIcons.addIcons(
      codeIcon,
      gridViewIcon,
      layersIcon,
      cloudIcon,
      buildingIcon,
      mobileIcon,
      moonIcon,
      boltIcon,
      accessibility1Icon,
      searchIcon,
      shieldCheckIcon,
      calendarIcon,
      refreshIcon,
      lightbulbIcon,
      successStandardIcon,
      heartIcon,
      worldIcon,
      popOutIcon,      infoCircleIcon,
      userIcon,
      cogIcon,
      twoWayArrowsIcon,
      timesCircleIcon,
      mapIcon,
      targetIcon,
      historyIcon,
      eyeIcon,
      envelopeIcon,
      clockIcon,
      timesIcon,
      checkIcon
    );
  }  projectStats = {
    version: 'v1.0',
    createdDate: 'June 2025',
    lastUpdated: 'June 2025',
    framework: 'Angular 19',
    designSystem: 'VMware Clarity',
    language: 'TypeScript',
    deployment: 'Azure Static Web Apps',
    cicd: 'Azure DevOps Pipelines'
  };techStack = [
    { 
      name: 'Angular 19', 
      icon: 'code', 
      description: 'Modern TypeScript framework with standalone components',
      details: {
        version: '19.x',
        features: ['Standalone Components', 'Signals', 'Control Flow Syntax'],
        reasoning: 'Latest Angular features for optimal performance and developer experience'
      }
    },
    { 
      name: 'VMware Clarity', 
      icon: 'grid-view', 
      description: 'Enterprise-grade design system for clean, professional UI',
      details: {
        version: '17.x',
        features: ['Accessibility-first', 'Dark/Light Theme', 'Responsive Components'],
        reasoning: 'Professional design system with built-in accessibility and theming'
      }
    },
    { 
      name: 'TypeScript', 
      icon: 'code', 
      description: 'Type-safe JavaScript for robust development',
      details: {
        version: '5.x',
        features: ['Strict Type Checking', 'Advanced Generics', 'Decorators'],
        reasoning: 'Enhanced code quality, better IDE support, and reduced runtime errors'
      }
    },
    { 
      name: 'SCSS/CSS Grid', 
      icon: 'layers', 
      description: 'Modern CSS architecture with advanced layout systems',
      details: {
        version: 'Latest',
        features: ['CSS Grid', 'CSS Custom Properties', 'Container Queries'],
        reasoning: 'Future-proof styling with excellent browser support and maintainability'
      }
    },
    { 
      name: 'Azure Static Web Apps', 
      icon: 'cloud', 
      description: 'Serverless hosting with global CDN distribution',
      details: {
        version: 'Latest',
        features: ['Global CDN', 'Auto-scaling', 'Custom Domains'],
        reasoning: 'Zero-configuration deployment with enterprise-grade performance'
      }
    },
    { 
      name: 'Azure DevOps', 
      icon: 'building', 
      description: 'Enterprise CI/CD pipelines for automated deployment',
      details: {
        version: 'Cloud',
        features: ['YAML Pipelines', 'Multi-stage Deployment', 'Build Optimization'],
        reasoning: 'Professional deployment workflow with version control integration'
      }
    }
  ];

  architectureDecisions = [
    {
      decision: 'Standalone Components Architecture',
      reasoning: 'Enables tree-shaking, reduces bundle size, and simplifies testing',
      impact: 'Faster load times and better developer experience',
      icon: 'layers'
    },
    {
      decision: 'VMware Clarity Design System',
      reasoning: 'Enterprise-grade accessibility, consistent UX, and professional appearance',
      impact: 'WCAG compliance and cohesive user interface',
      icon: 'grid-view'
    },
    {
      decision: 'Azure Static Web Apps',
      reasoning: 'Serverless architecture, global CDN, and seamless GitHub integration',
      impact: 'High performance, low latency, and simplified deployment',
      icon: 'cloud'
    },
    {
      decision: 'CSS Grid + Flexbox Hybrid',
      reasoning: 'Modern layout systems for responsive design without framework dependencies',
      impact: 'Optimal rendering performance and maintainable styles',
      icon: 'grid-view'
    }
  ];

  features = [
    { title: 'Responsive Design', description: 'Optimized for all devices and screen sizes', icon: 'mobile' },
    { title: 'Dark Mode Support', description: 'Seamless theme switching for user preference', icon: 'moon' },
    { title: 'Performance Optimized', description: 'Lazy loading and efficient bundle splitting', icon: 'bolt' },
    { title: 'Accessibility Ready', description: 'WCAG compliant with semantic HTML structure', icon: 'accessibility-1' },
    { title: 'SEO Friendly', description: 'Meta tags and structured data for search engines', icon: 'search' },
    { title: 'Type Safe', description: 'Full TypeScript coverage for reliability', icon: 'shield-check' }
  ];

  aiCollaborationStory = {
    introduction: "This portfolio represents a unique collaboration between human creativity and AI assistance. Together, we've crafted a professional showcase that blends technical excellence with thoughtful design.",
    journey: [
      {
        phase: 'Conceptualization',
        description: 'We started with your vision for a modern, professional portfolio that would stand out in the competitive tech landscape.',
        achievement: 'Defined the architecture using Angular 19 with standalone components and Clarity design system.'
      },
      {
        phase: 'Development',
        description: 'Through iterative collaboration, we built each component with attention to detail, ensuring clean code and optimal user experience.',
        achievement: 'Created responsive components with advanced features like theme switching and mobile optimization.'
      },
      {
        phase: 'Enhancement',
        description: 'We continuously refined the application, adding sophisticated styling, accessibility features, and performance optimizations.',
        achievement: 'Achieved enterprise-grade quality with comprehensive CI/CD pipeline and Azure deployment.'
      },
      {
        phase: 'Innovation',
        description: 'Our partnership demonstrates how AI can enhance human capabilities, creating solutions that neither could achieve alone.',
        achievement: 'Built a showcase that represents the future of human-AI collaboration in software development.'
      }
    ],
    collaboration: "What makes this project special is our collaborative approach. You brought the vision, requirements, and human insight, while I contributed technical expertise, best practices, and implementation efficiency. Together, we created something that showcases not just your professional skills, but also the potential of thoughtful human-AI partnership."
  };  githubUrl = '#'; // TODO: Update with actual repository URL
  liveUrl = window.location.origin; // Current live application URL

  // Modal state
  showGitHubModal = false;
  // Method to handle GitHub link click
  onGitHubClick(event: Event): void {
    event.preventDefault();
    console.log('GitHub link clicked, opening modal');
    this.showGitHubModal = true;
    console.log('Modal state:', this.showGitHubModal);
  }

  // Method to close the modal
  closeGitHubModal(): void {
    console.log('Closing modal');
    this.showGitHubModal = false;
  }
}
