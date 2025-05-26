import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule } from '@clr/angular';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, ClarityModule],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.css'
})
export class ExperienceComponent {
  experiences = [
    {
      company: 'Major UK Political Organization – CCHQ',
      location: 'London SW1H 9NP',
      period: 'July 2013 to present',
      description: 'At CCHQ (Conservative Party) I developed and maintained a mission-critical CRM platform for election campaigns that enabled voter engagement, campaign management, and data-driven decision-making while securely handling large voter datasets.',
      achievements: [
        {
          title: 'Front-End Evolution and Modernization',
          description: 'Contributed throughout the complete technical evolution of the CRM platform from co-developing the initial Web Forms/MVC implementation, transitioning core applications to AngularJS to improve user experience, and successfully migrating three major CRM applications to modern Angular. These migrations reduced page load times, improved maintainability through component-based architecture, and established reusable components that accelerated future development.',
          details: []
        },
        {
          title: 'Backend Development',
          description: 'Developed and maintained essential backend systems for the CRM using C#, ASP.NET Core, ASP.NET MVC/Web API, Windows Services, and Azure CDN, including deployment of web applications to production environments. Maintained third-party software components (Braintree, Gocardless, Captcha, Azure Cognitive Services), ensuring compliance with licensing constraints.',
          details: []
        },
        {
          title: '.NET Modernization',
          description: 'Successfully migrated apps from .NET Framework CRM to a modular .NET Core architecture, enabling independent deployments and enhancing maintainability.',
          details: []
        },
        {
          title: 'API Development and Deployment',
          description: 'Automated a previously manual, confidential approval process by integrating a third-party law enforcement API and developing a custom webhook. This integration significantly improved efficiency and data security while adhering to strict confidentiality protocols. Additionally, developed and deployed RESTful APIs for microsites and third-party applications, playing a key role in improving internal data accessibility and streamlining key operational workflows.',
          details: []
        },
        {
          title: 'Scalability and Performance Optimization',
          description: 'Optimized the CRM platform\'s data synchronization process and resolved resource contention issues by implementing parallel processing in Windows services. This significantly improved system throughput and response times, enhancing overall system performance and stability.',
          details: []
        },
        {
          title: 'Database Architecture and Performance Tuning',
          description: 'Designed and implemented database tables, including defining indexes and triggers, to optimize data storage and retrieval. Optimized dozens of stored procedures using execution plan analysis and deadlock resolution techniques, resulting in substantial improvements in query execution speed and overall database efficiency across key systems/applications. Migration to versioned tables, enhancing data management and integrity.',
          details: []
        },
        {
          title: 'Reporting Solutions',
          description: 'Designed a Telerik Reporting abstraction library for enhanced maintainability and future migration. Developed dozens of PDF report templates used across multiple applications.',
          details: []
        },
        {
          title: 'WPF Development',
          description: 'Took the initiative to create three WPF applications to streamline the monitoring and management of key campaigning backend processes and support specific ad-hoc requests, resulting in improved operational efficiency. Migrated them from .NET to .NET Core.',
          details: []
        },
        {
          title: 'Monitoring and Performance Tools',
          description: 'Proficient in using AppDynamics for real-time performance monitoring, enabling proactive identification of performance bottlenecks and optimization of database and application performance.',
          details: []
        },
        {
          title: 'Technical Support',
          description: 'Provided critical technical support for high-profile events, including annual political conferences and election days, involving data management, API integration, and real-time updates to ensure accurate and timely information dissemination. Due to the sensitive nature of these events, specific details are confidential.',
          details: []
        },
        {
          title: 'Technical Interviewer',
          description: 'Collaborated with my manager to evaluate candidates for software development roles through technical interviews, focusing on C# proficiency, problem-solving skills, growth potential, and commitment to the profession.',
          details: []
        },
        {
          title: 'Mentorship',
          description: 'Guided junior developers on various technologies and core parts of the CRM architecture, including C#, ASP.NET Core, AngularJS, and SQL Server optimization.',
          details: []
        }
      ]
    },
    {
      company: 'Wairbut S.A',
      period: 'September 2000 - February 2013',
      description: 'Previous employment history available upon request.',
      achievements: []
    }
  ];
}
