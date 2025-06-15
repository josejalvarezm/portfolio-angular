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
  }

  projectStats = {
    createdDate: 'December 2024',
    lastUpdated: 'June 2025',
    framework: 'Angular 19',
    designSystem: 'VMware Clarity',
    language: 'TypeScript',
    deployment: 'Azure Static Web Apps',
    cicd: 'Azure DevOps Pipelines'
  };
  techStack = [
    { name: 'Angular 19', icon: 'code', description: 'Modern TypeScript framework with standalone components' },
    { name: 'VMware Clarity', icon: 'grid-view', description: 'Enterprise-grade design system for clean, professional UI' },
    { name: 'TypeScript', icon: 'code', description: 'Type-safe JavaScript for robust development' },
    { name: 'SCSS', icon: 'layers', description: 'Advanced CSS preprocessing for maintainable styles' },
    { name: 'Azure Static Web Apps', icon: 'cloud', description: 'Serverless hosting with global CDN distribution' },
    { name: 'Azure DevOps', icon: 'building', description: 'CI/CD pipelines for automated deployment' }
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
