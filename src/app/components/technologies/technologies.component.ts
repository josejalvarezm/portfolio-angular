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
  timelineIcon,
  bullseyeIcon,
  fileGroupIcon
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
 * Interface for technology category in an era
 */
interface TechnologyCategory {
  name: string;
  icon: string;
  technologies: TechnologyItem[];
}

/**
 * Interface for technology era timeline items
 */
interface TechnologyEra {
  period: string;
  title: string;
  description: string;
  categories: TechnologyCategory[];
  highlights?: string[];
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
  styleUrls: ['./technologies.component.css']
})
export class TechnologiesComponent implements OnInit {
  /** Flag to track if the current view is on a mobile device */
  isMobile = false;

  // Timeline enums for template
  ClrTimelineLayout = ClrTimelineLayout;
  ClrTimelineStepState = ClrTimelineStepState;
  /**
   * Constructor - registers Clarity icons used in the component
   */  constructor() {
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
      timelineIcon,
      bullseyeIcon,
      fileGroupIcon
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
   */
  @HostListener('window:resize', ['$event'])
  onResize(): void {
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
    ],    backend: [
      { name: 'ASP.NET Core Web API', experience: '5+ years' },
      { name: '.NET 6+', experience: '3+ years' },
      { name: 'Windows Services', experience: '8+ years' },
      { name: 'WCF', experience: '5 years (2014-2019)' },
      { name: '.NET Framework', experience: '10+ years' },
      { name: 'RESTful APIs', experience: '10+ years' }
    ],    database: [
      { name: 'SQL Server (T-SQL, performance tuning, index optimization)', experience: '15+ years' },
      { name: 'DAAB (Microsoft Enterprise Library)', experience: '11+ years (2014-Present)' },
      { name: 'Entity Framework', experience: '3 years total (2011-2013, brief 2013)' },
      { name: 'Stored Procedures', experience: '15+ years' }
    ],
    cloudDevOps: [
      { name: 'Azure DevOps CI/CD', experience: '5+ years' },
      { name: 'Azure CDN', experience: '3+ years' },
      { name: 'Git', experience: '8+ years' },
      { name: 'AppDynamics monitoring', experience: '9+ years' }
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
    { name: 'NgRx state management', category: 'State Management' },
    { name: 'Dapper', category: 'Database' },
  ];

  /** Technology eras for timeline display */
  technologyEras: TechnologyEra[] = [
    {
      period: '2020-Present',
      title: 'Modern Full-Stack Era',
      description: 'Focus on cloud-native development, microservices architecture, and modern frontend frameworks.',      categories: [        {
          name: 'Frontend',
          icon: 'display',
          technologies: [
            { name: 'Angular 17+', experience: '2+ years' },
            { name: 'TypeScript', experience: '6+ years' },
            { name: 'JavaScript', experience: '20+ years' },
            { name: 'Bootstrap 5', experience: '3+ years' },
            { name: 'Clarity Design', experience: 'Current project' }
          ]
        },{
          name: 'Backend',
          icon: 'nodes',
          technologies: [
            { name: 'C#', experience: '20+ years' },
            { name: 'ASP.NET Core', experience: '5+ years' },
            { name: '.NET 6+', experience: '3+ years' },
            { name: 'RESTful APIs', experience: '10+ years' }
          ]
        },        {
          name: 'Cloud & DevOps',
          icon: 'cloud',
          technologies: [
            { name: 'Azure DevOps', experience: '5+ years' },
            { name: 'Azure CDN', experience: '3+ years' },
            { name: 'Git', experience: '8+ years' },
            { name: 'AppDynamics', experience: '3+ years' }
          ]
        },        {
          name: 'Database',
          icon: 'data-cluster',
          technologies: [
            { name: 'SQL Server', experience: '15+ years' },
            { name: 'DAAB (Microsoft Enterprise Library)', experience: '11+ years (2014-Present)' },
            { name: 'Dapper', experience: 'Current year' },
            { name: 'Stored Procedures', experience: '15+ years' }
          ]
        },
        {
          name: 'Reporting',
          icon: 'file-group',
          technologies: [
            { name: 'Telerik Reports', experience: '10+ years' }
          ]
        },
        {
          name: 'Research',
          icon: 'flask',
          technologies: [
            { name: 'Docker/Kubernetes', experience: '1 year' },
            { name: 'RabbitMQ with Akka.NET', experience: '1 year' },
            { name: 'Redis', experience: '1 year' },
            { name: 'NgRx', experience: '1 year' },
            { name: 'Angular 19/React', experience: '1 year' },
            { name: 'Dapper', experience: '1 year' },
          ]
        }
      ],
      highlights: [
        'Successfully migrated 3 major CRM applications from AngularJS to Angular',
        'Implemented modern CI/CD pipelines with Azure DevOps',
        'Achieved 300% performance improvements through database optimization'
      ]
    },
    {
      period: '2013-2020',
      title: 'Migration & Modernization Era',
      description: 'Transitioning from legacy technologies to modern web development practices.',
      categories: [        {
          name: 'Frontend Evolution',
          icon: 'display',
          technologies: [
            { name: 'AngularJS', experience: '4 years' },
            { name: 'JavaScript', experience: '20+ years' },
            { name: 'Bootstrap 3/4', experience: '7+ years' },
            { name: 'ASP.NET MVC', experience: '8+ years' },
            { name: 'WebForms', experience: '5+ years' }
          ]
        },        {
          name: 'Backend',
          icon: 'nodes',
          technologies: [
            { name: 'C#', experience: '20+ years' },
            { name: '.NET Framework', experience: '10+ years' },
            { name: 'Windows Services', experience: '8+ years' },
            { name: 'WCF', experience: '5 years (2014-2019)' }
          ]
        },        {
          name: 'Database',
          icon: 'data-cluster',
          technologies: [
            { name: 'SQL Server', experience: '15+ years' },
            { name: 'Entity Framework', experience: '2 years (2011-2013)' },
            { name: 'DAAB (Microsoft Enterprise Library)', experience: '11+ years (2014-Present)' },
            { name: 'Stored Procedures', experience: '15+ years' },
            { name: 'T-SQL Optimization', experience: '10+ years' }
          ]
        },
        {
          name: 'Reporting',
          icon: 'file-group',
          technologies: [
            { name: 'Telerik Reports', experience: '10+ years' }
          ]
        },
      ],
      highlights: [
        'Led platform evolution through 4 major technology transitions',
        'Optimized 50+ stored procedures with 200-300% performance gains',
        'Developed monitoring solutions with AppDynamics'
      ]
    },
    {
      period: '2000-2013',
      title: 'Foundation & Enterprise Era',
      description: 'Building enterprise applications for government and corporate clients.',
      categories: [        {
          name: 'Desktop Applications',
          icon: 'computer',
          technologies: [
            { name: 'WPF', experience: '8+ years' },
            { name: 'Silverlight', experience: '5+ years' },
            { name: 'WinForms', experience: '6+ years' }
          ]
        },        {
          name: 'Backend',
          icon: 'nodes',
          technologies: [
            { name: 'VB.NET', experience: '8+ years' },
            { name: 'C#', experience: '20+ years' },
            { name: 'JavaScript', experience: '20+ years' },
            { name: 'Web Services', experience: '8+ years' }
          ]
        },
        {
          name: 'Database',
          icon: 'data-cluster',
          technologies: [
            { name: 'Oracle', experience: '5+ years' },
            { name: 'SQL Server', experience: '15+ years' }
          ]
        },
        {
          name: 'Reporting',
          icon: 'file-group',
          technologies: [
            { name: 'Crystal Reports', experience: '4+ years' }
          ]
        }
      ],
      highlights: [
        'Delivered 22 .NET projects for Spanish Government ministries',
        'Led cattle traceability system using WPF and NHibernate',
        'Architected dual-system solution for Government of Extremadura'
      ]
    }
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
