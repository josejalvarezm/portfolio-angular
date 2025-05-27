import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule } from '@clr/angular';

@Component({
  selector: 'app-technologies',
  standalone: true,
  imports: [CommonModule, ClarityModule],
  templateUrl: './technologies.component.html',
  styleUrl: './technologies.component.css'
})
export class TechnologiesComponent {
  currentStack = {
    frontend: [
      { name: 'Angular 17', experience: '2+ years Angular 17, 6+ years TypeScript' },
      { name: 'TypeScript', experience: '6+ years' },
      { name: 'JavaScript', experience: '10+ years' },
      { name: 'HTML/CSS', experience: '15+ years' }
    ],
    backend: [
      { name: 'ASP.NET Core Web API', experience: '4+ years' },
      { name: 'C# (.NET 6+)', experience: '15+ years' },
      { name: 'Windows Services', experience: '8+ years' },
      { name: 'RESTful APIs', experience: '10+ years' }
    ],
    database: [
      { name: 'SQL Server', experience: '11+ years' },
      { name: 'T-SQL', experience: '11+ years' },
      { name: 'Performance Tuning', experience: '8+ years' },
      { name: 'Index Optimization', experience: '8+ years' }
    ],
    cloudDevOps: [
      { name: 'Azure DevOps CI/CD', experience: '5+ years' },
      { name: 'Azure CDN', experience: '3+ years' },
      { name: 'Git', experience: '8+ years' }
    ]
  };

  legacyStack = {
    frontend: [
      { name: 'AngularJS', experience: '4 years' },
      { name: 'ASP.NET MVC/WebForms', experience: '8+ years' },
      { name: 'jQuery', experience: '6+ years' },
      { name: 'WPF', experience: '8+ years' },
      { name: 'Silverlight', experience: '5+ years' }
    ],
    backend: [
      { name: 'WCF', experience: '6+ years' },
      { name: '.NET Framework', experience: '10+ years' },
      { name: 'VB.NET', experience: '8+ years' },
      { name: 'VB6', experience: '4+ years' }
    ],
    dataAccess: [
      { name: 'Entity Framework', experience: '8+ years' },
      { name: 'Dapper', experience: '3+ years' },
      { name: 'Stored Procedures', experience: '11+ years' },
      { name: 'NHibernate', experience: '3+ years' },
      { name: 'Crystal Reports', experience: '4+ years' }
    ],
    monitoring: [
      { name: 'AppDynamics', experience: '3+ years' }
    ]
  };

  sideProjects = [
    { name: 'Angular 19', category: 'Frontend' },
    { name: 'React', category: 'Frontend' },
    { name: 'NgRx', category: 'State Management' },
    { name: '.NET Core Microservices', category: 'Backend' },
    { name: 'Akka.NET', category: 'Actor Model' },
    { name: 'RabbitMQ', category: 'Message Processing' },
    { name: 'Redis', category: 'Caching/NoSQL' },
    { name: 'Docker', category: 'DevOps' },
    { name: 'Kubernetes', category: 'DevOps' }
  ];

  technologyEvolution = [
    { period: '2000-2004', technologies: 'VB6, Crystal Reports, ASP, AS400, SQL Server' },
    { period: '2004-2008', technologies: 'VB.NET, ASP.NET, SQL Server, ORM' },
    { period: '2008-2013', technologies: 'WPF, Silverlight, C#, VB.NET, SQL Server' },
    { period: '2013-2017', technologies: 'ASP.NET MVC/WebForms, jQuery, SQL Server optimization' },
    { period: '2020-2022', technologies: 'AngularJS migration, .NET Framework to .NET Core transition' },
    { period: '2022-Present', technologies: 'Angular 17+ migration, ASP.NET Core, modern CI/CD practices' }
  ];

  getSideProjectCategories(): string[] {
    const categories = [...new Set(this.sideProjects.map(tech => tech.category))];
    return categories;
  }

  getSideProjectsByCategory(category: string) {
    return this.sideProjects.filter(tech => tech.category === category);
  }
}
