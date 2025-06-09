import {Component, CUSTOM_ELEMENTS_SCHEMA, HostListener, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {ClarityModule, ClrIconModule, ClrTimelineLayout, ClrTimelineStepState} from '@clr/angular';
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
@Component({
  selector: 'app-technologies',
  standalone: true,
  imports: [CommonModule, ClarityModule, ClrIconModule, CdsCardModule, CdsDividerModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './technologies.component.html',
  styleUrl: './technologies.component.css'
})
export class TechnologiesComponent implements OnInit {
  isMobile = false;
  
  // Timeline enums for template
  ClrTimelineLayout = ClrTimelineLayout;
  ClrTimelineStepState = ClrTimelineStepState;
  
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

  ngOnInit(): void {
    this.checkScreenSize();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any): void {
    this.checkScreenSize();
  }
  private checkScreenSize(): void {
    this.isMobile = window.innerWidth <= 575; // Bootstrap's small breakpoint, covers mobile devices including 375px
  }
  coreStack = [
    { name: 'C#', experience: '20+ years' },
    { name: 'ASP.NET Core', experience: '5+ years' },
    { name: 'Angular 17', experience: '2+ years' },
    { name: 'TypeScript', experience: '6+ years' },
    { name: 'SQL Server', experience: '15+ years' },
    { name: 'Azure DevOps', experience: '5+ years' }
  ];

  technicalExpertise = {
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

  technologyEvolution = [
    { period: '2022-Present', technologies: 'Angular 17+ migration, ASP.NET Core, modern CI/CD practices' },
    { period: '2015-2022', technologies: 'AngularJS→Angular migration, .NET Framework→Core transition, TFS→Git migration' },
    { period: '2008-2015', technologies: 'C#, ASP.NET MVC/WebForms, SQL Server performance optimization, WPF/Silverlight' },
    { period: '2000-2008', technologies: 'VB.NET, ASP.NET, foundational SQL Server and Oracle development' }
  ];

  currentResearch = [
    { name: 'Microservices with Docker/Kubernetes', category: 'Architecture' },
    { name: 'RabbitMQ with Akka.NET', category: 'Message Processing' },
    { name: 'Angular 19/React', category: 'Frontend' },
    { name: 'NgRx state management', category: 'State Management' }
  ];
  getResearchCategories(): string[] {
    return [...new Set(this.currentResearch.map(tech => tech.category))];
  }
  getResearchByCategory(category: string) {
    return this.currentResearch.filter(tech => tech.category === category);
  }
}
