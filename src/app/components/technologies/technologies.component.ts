import { Component, CUSTOM_ELEMENTS_SCHEMA, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule, ClrIconModule, ClrTimelineLayout, ClrTimelineStepState } from '@clr/angular';
import { CdsCardModule } from '@cds/angular/card';
import { CdsDividerModule } from '@cds/angular/divider';
import {
  ClarityIcons,
  rackServerIcon,
  displayIcon,
  nodesIcon,
  dataClusterIcon,
  cloudIcon,
  archiveIcon,
  buildingIcon,
  talkBubblesIcon,
  computerIcon,
  storageIcon,
  flaskIcon,
  timelineIcon
} from '@cds/core/icon';

/**
 * Interface for technology items with name and experience
 */
interface TechnologyItem {
  name: string;
  experience: string;
}

/**
 * Interface for research items with name and category
 */
interface ResearchItem {
  name: string;
  category: string;
}

/**
 * Interface for technology evolution timeline items
 */
interface TechnologyEvolution {
  period: string;
  technologies: string;
}

/**
 * Interface for technical expertise categories
 */
interface TechnicalExpertise {
  frontend: TechnologyItem[];
  backend: TechnologyItem[];
  database: TechnologyItem[];
  cloudDevOps: TechnologyItem[];
  legacy: TechnologyItem[];
}
/**
 * Technologies Component
 *
 * Displays the developer's technical skills, expertise, and technology evolution over time.
 * Features:
 * - Core technology stack with experience levels
 * - Detailed technical expertise by category (frontend, backend, database, etc.)
 * - Technology evolution timeline
 * - Current research and proof of concept projects
 *
 * Uses Clarity Design System components for UI presentation.
 */
@Component({
  selector: 'app-technologies',
  standalone: true,
  imports: [CommonModule, ClarityModule, ClrIconModule, CdsCardModule, CdsDividerModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './technologies.component.html',
  styleUrl: './technologies.component.css'
})
export class TechnologiesComponent implements OnInit {
  /** Flag to track if the current view is on a mobile device */
  isMobile = false;

  // Timeline enums for template
  ClrTimelineLayout = ClrTimelineLayout;
  ClrTimelineStepState = ClrTimelineStepState;

  /**
   * Constructor - registers Clarity icons used in the component
   */
  constructor() {
    ClarityIcons.addIcons(
      rackServerIcon,
      displayIcon,
      nodesIcon,
      dataClusterIcon,
      cloudIcon,
      archiveIcon,
      buildingIcon,
      talkBubblesIcon,
      computerIcon,
      storageIcon,
      flaskIcon,
      timelineIcon
    );
  }

  /**
   * Initialize component - check screen size on init
   */
  ngOnInit(): void {
    this.checkScreenSize();
  }

  /**
   * Listen for window resize events to update mobile status
   * @param event Window resize event
   */
  @HostListener('window:resize', ['$event'])
  onResize(event: Event): void {
    this.checkScreenSize();
  }

  /**
   * Check if the current screen size is mobile
   * Uses Bootstrap's small breakpoint (575px)
   */
  private checkScreenSize(): void {
    this.isMobile = window.innerWidth <= 575; // Bootstrap's small breakpoint, covers mobile devices including 375px
  }
  /** Core technology stack with experience levels */
  coreStack: TechnologyItem[] = [
    { name: 'C#', experience: '20+ years' },
    { name: 'ASP.NET Core', experience: '5+ years' },
    { name: 'Angular 17', experience: '2+ years' },
    { name: 'TypeScript', experience: '6+ years' },
    { name: 'SQL Server', experience: '15+ years' },
    { name: 'Azure DevOps', experience: '5+ years' }
  ];

  /** Detailed technical expertise by category */
  technicalExpertise: TechnicalExpertise = {
    frontend: [
      { name: 'Angular 17', experience: '2+ years' },
      { name: 'TypeScript', experience: '6+ years' },
      { name: 'AngularJS', experience: '4 years' },
      { name: 'ASP.NET MVC/WebForms', experience: '8+ years' }
    ],
    backend: [
      { name: 'ASP.NET Core Web API', experience: '5+ years' },
      { name: '.NET 6+', experience: '3+ years' },
      { name: 'Windows Services', experience: '8+ years' },
      { name: 'WCF', experience: '6+ years' },
      { name: '.NET Framework', experience: '10+ years' },
      { name: 'RESTful APIs', experience: '10+ years' }
    ],
    database: [
      { name: 'SQL Server (T-SQL, performance tuning, index optimization)', experience: '15+ years' },
      { name: 'Entity Framework', experience: '8+ years' },
      { name: 'Dapper', experience: '3+ years' },
      { name: 'Stored Procedures', experience: '15+ years' }
    ],
    cloudDevOps: [
      { name: 'Azure DevOps CI/CD', experience: '5+ years' },
      { name: 'Azure CDN', experience: '3+ years' },
      { name: 'Git', experience: '8+ years' },
      { name: 'AppDynamics monitoring', experience: '3+ years' }
    ],
    legacy: [
      { name: 'WPF', experience: '8+ years' },
      { name: 'Silverlight', experience: '5+ years' },
      { name: 'VB.NET', experience: '8+ years' },
      { name: 'Oracle', experience: '5+ years' },
      { name: 'Crystal Reports', experience: '4+ years' }
    ]
  };

  /** Technology evolution timeline */
  technologyEvolution: TechnologyEvolution[] = [
    { period: '2022-Present', technologies: 'Angular 17+ migration, ASP.NET Core, modern CI/CD practices' },
    { period: '2015-2022', technologies: 'AngularJS→Angular migration, .NET Framework→Core transition, TFS→Git migration' },
    { period: '2008-2015', technologies: 'C#, ASP.NET MVC/WebForms, SQL Server performance optimization, WPF/Silverlight' },
    { period: '2000-2008', technologies: 'VB.NET, ASP.NET, foundational SQL Server and Oracle development' }
  ];

  /** Current research and proof of concept projects */
  currentResearch: ResearchItem[] = [
    { name: 'Microservices with Docker/Kubernetes', category: 'Architecture' },
    { name: 'RabbitMQ with Akka.NET', category: 'Message Processing' },
    { name: 'Angular 19/React', category: 'Frontend' },
    { name: 'NgRx state management', category: 'State Management' }
  ];
  /**
   * Get unique research categories from the currentResearch array
   * @returns Array of unique category names
   */
  getResearchCategories(): string[] {
    return [...new Set(this.currentResearch.map(tech => tech.category))];
  }

  /**
   * Filter research items by category
   * @param category The category to filter by
   * @returns Array of research items in the specified category
   */
  getResearchByCategory(category: string): ResearchItem[] {
    return this.currentResearch.filter(tech => tech.category === category);
  }
}
