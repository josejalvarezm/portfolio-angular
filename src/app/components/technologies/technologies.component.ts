import { Component, CUSTOM_ELEMENTS_SCHEMA, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule, ClrIconModule, ClrTimelineLayout, ClrTimelineStepState } from '@clr/angular';
import { CdsCardModule } from '@cds/angular/card';
import { CdsDividerModule } from '@cds/angular/divider';
import { CdsBadgeModule } from '@cds/angular/badge';
import { CdsTagModule } from '@cds/angular/tag';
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
  fileGroupIcon,
  starIcon,
  layersIcon,
  codeIcon,
  certificateIcon,
  targetIcon,
  crownIcon
} from '@cds/core/icon';

/**
 * Interface for technology items with name and experience
 */
interface TechnologyItem {
  name: string;
  experience: string;
}

/**
 * Interface for hero skill items with enhanced properties
 */
interface HeroSkill {
  name: string;
  experience: string;
  experienceYears: number;
  proficiencyPercent: number;
  level: 'Expert' | 'Advanced' | 'Intermediate';
  icon: string;
}

/**
 * Interface for technology skill with proficiency
 */
interface TechnologySkill {
  name: string;
  experience: string;
  experienceYears: number;
  proficiencyPercent: number;
  level: 'Expert' | 'Advanced' | 'Intermediate' | 'Learning';
}

/**
 * Interface for technology category with enhanced skills
 */
interface EnhancedTechnologyCategory {
  name: string;
  icon: string;
  technologies: TechnologySkill[];
}

/**
 * Interface for currently learning items
 */
interface LearningItem {
  name: string;
  category: string;
  status: 'Active' | 'Research' | 'POC';
  icon: string;
}

/**
 * Interface for key achievements
 */
interface Achievement {
  title: string;
  description: string;
  technologies: string[];
  icon: string;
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
  imports: [CommonModule, ClarityModule, ClrIconModule, CdsCardModule, CdsDividerModule, CdsBadgeModule, CdsTagModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './technologies.component.html',
  styleUrls: ['./technologies.component.css']
})
export class TechnologiesComponent implements OnInit {
  /** Flag to track if the current view is on a mobile device */
  isMobile = false;

  // Timeline enums for template
  ClrTimelineLayout = ClrTimelineLayout;
  ClrTimelineStepState = ClrTimelineStepState;  /**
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
      fileGroupIcon,
      starIcon,
      layersIcon,
      codeIcon,
      certificateIcon,
      targetIcon,
      crownIcon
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

  /** Hero skills - top 6 core technologies with visual emphasis */
  heroSkills: HeroSkill[] = [
    {
      name: 'C#',
      experience: '20+ years',
      experienceYears: 20,
      proficiencyPercent: 95,
      level: 'Expert',
      icon: 'code'
    },
    {
      name: 'ASP.NET Core',
      experience: '5+ years',
      experienceYears: 5,
      proficiencyPercent: 90,
      level: 'Expert',
      icon: 'nodes'
    },
    {
      name: 'SQL Server',
      experience: '15+ years',
      experienceYears: 15,
      proficiencyPercent: 95,
      level: 'Expert',
      icon: 'data-cluster'
    },    {
      name: 'Angular',
      experience: '3+ years',
      experienceYears: 3,
      proficiencyPercent: 85,
      level: 'Advanced',
      icon: 'display'
    },
    {
      name: 'TypeScript',
      experience: '6+ years',
      experienceYears: 6,
      proficiencyPercent: 88,
      level: 'Advanced',
      icon: 'code'
    },
    {
      name: 'Azure DevOps',
      experience: '5+ years',
      experienceYears: 5,
      proficiencyPercent: 80,
      level: 'Advanced',
      icon: 'cloud'
    }
  ];

  /** Technology categories with enhanced skill data */
  technologyCategories: EnhancedTechnologyCategory[] = [
    {
      name: 'Architecture & Design',
      icon: 'nodes',
      technologies: [
        { name: 'Distributed Systems', experience: '5+ years', experienceYears: 5, proficiencyPercent: 85, level: 'Advanced' },
        { name: 'Service-Oriented Architecture', experience: '8+ years', experienceYears: 8, proficiencyPercent: 88, level: 'Advanced' },
        { name: 'Microservices Architecture', experience: '5+ years', experienceYears: 5, proficiencyPercent: 80, level: 'Advanced' },
        { name: 'API Design', experience: '10+ years', experienceYears: 10, proficiencyPercent: 90, level: 'Expert' },
        { name: 'Independent Deployment', experience: '5+ years', experienceYears: 5, proficiencyPercent: 85, level: 'Advanced' }
      ]
    },
    {
      name: 'Frontend Development',
      icon: 'display',
      technologies: [        { name: 'Angular', experience: '3+ years', experienceYears: 3, proficiencyPercent: 85, level: 'Advanced' },
        { name: 'TypeScript', experience: '6+ years', experienceYears: 6, proficiencyPercent: 88, level: 'Advanced' },
        { name: 'JavaScript', experience: '20+ years', experienceYears: 20, proficiencyPercent: 95, level: 'Expert' },
        { name: 'AngularJS', experience: '10 years (2015-2025)', experienceYears: 10, proficiencyPercent: 90, level: 'Expert' },
        { name: 'Bootstrap', experience: '8+ years', experienceYears: 8, proficiencyPercent: 85, level: 'Advanced' },
        { name: 'Clarity Design', experience: 'Current', experienceYears: 1, proficiencyPercent: 70, level: 'Intermediate' }
      ]
    },
    {
      name: 'Backend Development',
      icon: 'nodes',
      technologies: [
        { name: 'C#', experience: '20+ years', experienceYears: 20, proficiencyPercent: 95, level: 'Expert' },
        { name: 'ASP.NET Core', experience: '5+ years', experienceYears: 5, proficiencyPercent: 90, level: 'Expert' },
        { name: '.NET 6+', experience: '3+ years', experienceYears: 3, proficiencyPercent: 85, level: 'Advanced' },
        { name: 'RESTful APIs', experience: '10+ years', experienceYears: 10, proficiencyPercent: 90, level: 'Expert' },
        { name: 'Microservices Architecture', experience: '5+ years (CCHQ)', experienceYears: 5, proficiencyPercent: 85, level: 'Advanced' },
        { name: 'Windows Services', experience: '8+ years', experienceYears: 8, proficiencyPercent: 85, level: 'Advanced' },
        { name: 'WCF', experience: '5 years', experienceYears: 5, proficiencyPercent: 75, level: 'Advanced' }
      ]
    },
    {
      name: 'Database & Data',
      icon: 'data-cluster',
      technologies: [
        { name: 'SQL Server', experience: '15+ years', experienceYears: 15, proficiencyPercent: 95, level: 'Expert' },
        { name: 'T-SQL & Performance Tuning', experience: '15+ years', experienceYears: 15, proficiencyPercent: 92, level: 'Expert' },
        { name: 'DAAB (Enterprise Library)', experience: '11+ years', experienceYears: 11, proficiencyPercent: 90, level: 'Expert' },
        { name: 'Stored Procedures', experience: '15+ years', experienceYears: 15, proficiencyPercent: 90, level: 'Expert' },
        { name: 'Entity Framework', experience: '3 years', experienceYears: 3, proficiencyPercent: 70, level: 'Intermediate' },
        { name: 'Oracle', experience: '5+ years', experienceYears: 5, proficiencyPercent: 75, level: 'Advanced' }
      ]
    },
    {
      name: 'Cloud & DevOps',
      icon: 'cloud',
      technologies: [
        { name: 'Azure DevOps', experience: '5+ years', experienceYears: 5, proficiencyPercent: 80, level: 'Advanced' },
        { name: 'Azure CDN', experience: '3+ years', experienceYears: 3, proficiencyPercent: 75, level: 'Advanced' },
        { name: 'Git', experience: '8+ years', experienceYears: 8, proficiencyPercent: 85, level: 'Advanced' },
        { name: 'CI/CD Pipelines', experience: '5+ years', experienceYears: 5, proficiencyPercent: 80, level: 'Advanced' },
        { name: 'AppDynamics', experience: '9+ years', experienceYears: 9, proficiencyPercent: 80, level: 'Advanced' }
      ]
    }
  ];

  /** Currently learning technologies */
  currentlyLearning: LearningItem[] = [    { name: 'Docker & Kubernetes', category: 'Containerization', status: 'Active', icon: 'cloud' },
    { name: 'RabbitMQ with Akka.NET', category: 'Message Processing', status: 'Research', icon: 'nodes' },
    { name: 'NgRx State Management', category: 'Frontend Architecture', status: 'POC', icon: 'display' },
    { name: 'Dapper ORM', category: 'Database', status: 'Active', icon: 'data-cluster' },
    { name: 'Angular & React', category: 'Modern Frontend', status: 'Research', icon: 'code' },
    { name: 'Redis Caching', category: 'Performance', status: 'POC', icon: 'storage' }
  ];

  /** Key technical achievements */
  keyAchievements: Achievement[] = [
    {      title: 'Legacy System Modernization',
      description: 'Successfully migrated 3 major CRM applications from AngularJS to Angular, improving performance by 300%',
      technologies: ['Angular', 'TypeScript', 'ASP.NET Core'],
      icon: 'target'
    },
    {
      title: 'Database Performance Optimization',
      description: 'Achieved 300% performance improvements through advanced T-SQL optimization and index restructuring',
      technologies: ['SQL Server', 'T-SQL', 'Performance Tuning'],
      icon: 'data-cluster'
    },
    {
      title: 'Distributed Architecture Design',
      description: 'Designed and implemented scalable distributed services with independent deployment capabilities serving 10,000+ concurrent users',
      technologies: ['Microservices', 'Distributed Systems', 'CI/CD Pipelines', 'SOA'],
      icon: 'nodes'
    },
    {
      title: 'Modern CI/CD Implementation',
      description: 'Implemented comprehensive CI/CD pipelines with Azure DevOps, reducing deployment time by 80%',
      technologies: ['Azure DevOps', 'Git', 'CI/CD'],
      icon: 'cloud'
    }
  ];
  /** Core technology stack with experience levels */
  coreStack: TechnologyItem[] = [
    { name: 'C#', experience: '20+ years' },
    { name: 'ASP.NET Core', experience: '5+ years' },
    { name: 'Angular', experience: '3+ years' },
    { name: 'TypeScript', experience: '6+ years' },
    { name: 'SQL Server', experience: '15+ years' },
    { name: 'Azure DevOps', experience: '5+ years' }
  ];
  /** Detailed technical expertise by category */
  technicalExpertise: TechnicalExpertise = {    frontend: [
      { name: 'Angular', experience: '3+ years' },
      { name: 'TypeScript', experience: '6+ years' },
      { name: 'AngularJS', experience: '10 years (2015-2025)' },
      { name: 'ASP.NET MVC/WebForms', experience: '8+ years' }
    ],backend: [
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
  technologyEvolution: TechnologyEvolution[] = [    { period: '2022-Present', technologies: 'Angular migration, ASP.NET Core, Microservices Architecture, modern CI/CD practices' },
    { period: '2015-2025', technologies: 'AngularJS development and expertise, .NET Framework→Core transition, TFS→Git migration' },
    { period: '2008-2015', technologies: 'C#, ASP.NET MVC/WebForms, SQL Server performance optimization, WPF/Silverlight' },
    { period: '2000-2008', technologies: 'VB.NET, ASP.NET, foundational SQL Server and Oracle development' }
  ];
  /** Current research and proof of concept projects */
  currentResearch: ResearchItem[] = [    { name: 'Microservices with Docker/Kubernetes', category: 'Architecture' },
    { name: 'RabbitMQ with Akka.NET', category: 'Message Processing' },
    { name: 'Angular/React', category: 'Frontend' },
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
            { name: 'Angular', experience: '3+ years' },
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
          icon: 'flask',          technologies: [
            { name: 'Docker/Kubernetes', experience: '1 year' },
            { name: 'RabbitMQ with Akka.NET', experience: '1 year' },
            { name: 'Redis', experience: '1 year' },
            { name: 'NgRx', experience: '1 year' },
            { name: 'Angular/React', experience: '1 year' },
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
      categories: [        {          name: 'Frontend Evolution',
          icon: 'display',
          technologies: [
            { name: 'AngularJS', experience: '10 years (2015-2025)' },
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
