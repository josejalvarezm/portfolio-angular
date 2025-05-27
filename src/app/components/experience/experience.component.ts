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
      company: 'Conservative Party (CCHQ)',
      location: 'London, UK',
      period: 'July 2013 - Present',
      role: 'Senior Full-Stack Developer',
      reporting: 'Reporting to Head of Applications',
      description: 'Senior developer on mission-critical CRM platform serving political campaigns and voter engagement, handling thousands of concurrent users during peak campaign periods.',
      categories: [
        {
          title: 'Technical Leadership & Architecture',
          achievements: [
            {
              title: 'Platform Evolution',
              description: 'Contributed to technical evolution through 4 major technology transitions, adapting from legacy Silverlight/WebForms to modern Angular 17 + .NET Core architecture'
            },
            {
              title: 'Modernization Projects',
              description: 'Spearheaded migration of 3 major CRM applications from AngularJS to Angular, establishing component-based architecture and reusable libraries'
            },
            {
              title: 'Legacy Migration',
              description: 'Successfully transitioned monolithic .NET Framework applications to modular .NET Core services, enabling independent deployments and improved maintainability'
            }
          ]
        },
        {
          title: 'Performance & Optimization',
          achievements: [
            {
              title: 'Database Excellence',
              description: 'Designed optimized schemas and performance-tuned 50+ stored procedures using execution plan analysis, achieving 200-300% performance improvements'
            },
            {
              title: 'System Scalability',
              description: 'Resolved critical resource contention through parallel processing implementation in Windows services, improving throughput by 60%'
            },
            {
              title: 'Monitoring Integration',
              description: 'AppDynamics monitoring for proactive performance bottleneck identification'
            }
          ]
        },
        {
          title: 'Development & Integration',
          achievements: [
            {
              title: 'API Development',
              description: 'Built secure RESTful APIs and custom webhooks, automating manual approval processes while maintaining strict confidentiality protocols'
            },
            {
              title: 'Third-party Integration',
              description: 'Maintained and integrated payment systems (Braintree, GoCardless), captcha services, and Azure Cognitive Services'
            },
            {
              title: 'WPF Applications',
              description: 'Developed 3 campaign monitoring applications, later migrated to .NET Core'
            }
          ]
        },
        {
          title: 'Team Collaboration',
          achievements: [
            {
              title: 'Technical Interviews',
              description: 'Collaborated with management to evaluate C# developer candidates'
            },
            {
              title: 'Mentorship',
              description: 'Guided junior developers on ASP.NET Core, Angular, and SQL Server optimization'
            }
          ]
        }
      ],
      technologies: 'C#, ASP.NET Core, Angular 17, TypeScript, SQL Server, Azure DevOps, WPF, Windows Services'
    },
    {
      company: 'Wairbut S.A',
      location: 'Madrid, Spain',
      period: 'September 2000 - February 2013',
      role: 'Programmer Analyst',
      description: 'IT consulting company serving Spanish Government ministries, Siemens, Ericsson, and enterprise clients.',
      categories: [
        {
          title: 'Major Government Projects',
          achievements: [
            {
              title: 'Animal Health Inspection System (2011)',
              description: 'Team lead for cattle traceability system (Government of Aragon) using WPF 3.5, C#, NHibernate, implementing MVVM, IoC patterns with real-time web service integration'
            },
            {
              title: 'Einfosagex Platform (2008-2013)',
              description: 'Architect for dual-system solution (Government of Extremadura) combining tablet-based WPF inspection tools with web-based management portal'
            },
            {
              title: 'Enterprise Portfolio',
              description: 'Delivered 22 .NET projects across multiple Spanish Government ministries'
            }
          ]
        },
        {
          title: 'Early Career Foundation',
          achievements: [
            {
              title: 'Technology Mastery',
              description: 'Built expertise in VB6, ASP.NET, C#, SQL Server, and Crystal Reports'
            },
            {
              title: 'Government Standards',
              description: 'Developed applications following Métrica 3 methodology and EC compliance requirements'
            },
            {
              title: 'Database Design',
              description: 'Created robust RDBMS architectures for high-volume government data processing'
            }
          ]
        }
      ],
      technologies: 'C#, VB.NET, WPF, ASP.NET, SQL Server, Oracle, NHibernate, WebServices'
    }
  ];
}
