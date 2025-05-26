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
  coreProjects = {
    frontend: [
      'Angular 17', 'TypeScript', 'AngularJS', 'JavaScript',
      'ASP.NET (MVC, Webforms)', 'Bootstrap'
    ],
    backend: [
      'ASP.NET Core (MVC, Web API, webhooks)',
      'C#', 'ASP.NET (MVC, Webforms)', '.NET Core (Windows Services)',
      'WCF', 'Microsoft Enterprise Library (Data Access Application Block/DAAB)'
    ],
    database: [
      'SQL Server', 'design', 'programmability and query optimization'
    ],
    cloud: [
      'Azure DevOps (CI/CD)', 'Microsoft Azure (Azure CDN integration and configuration)'
    ],
    versionControl: [
      'Git', 'TFS'
    ]
  };

  sideProjects = [
    'Angular 19', 'React', 'NgRx', 'Axios',
    '.NET Core microservices', 'Akka.NET', 'RabbitMQ',
    'Redis', 'Dapper', 'Docker', 'Kubernetes', 'Azure DevOps (CI/CD)'
  ];
}
