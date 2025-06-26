import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule } from '@clr/angular';
import { ClrTimelineLayout, ClrTimelineStepState } from '@clr/angular';
import {
  ClarityIcons,
  briefcaseIcon,
  mapMarkerIcon,
  userIcon,
  bullseyeIcon,
  thinClientIcon,
  calendarIcon
} from '@cds/core/icon';

// Register the icons
ClarityIcons.addIcons(
  briefcaseIcon,
  mapMarkerIcon,
  userIcon,
  bullseyeIcon,
  thinClientIcon,
  calendarIcon
);

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, ClarityModule],
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css']
})
export class ExperienceComponent {
  ClrTimelineLayout = ClrTimelineLayout;
  ClrTimelineStepState = ClrTimelineStepState;

  experiences = [
    {
      company: 'Conservative Party (CCHQ)',
      location: 'London, UK',
      period: 'July 2013 - Present (11+ years)',
      role: 'Senior Full-Stack Developer',
      reporting: 'Reporting to Head of Applications',
      description: 'Senior developer on mission-critical CRM platform serving political campaigns and voter engagement, handling high-volume concurrent users during peak campaign periods.',
      categories: [
        {
          title: 'Technical Leadership & Architecture',
          achievements: [            {
              title: 'Platform Evolution',
              description: 'Contributed to technical evolution through 4 major technology transitions over 11+ years, adapting from legacy Silverlight/WebForms to modern Angular 17 + .NET Core architecture'
            },
            {
              title: 'Modernization Projects',
              description: 'Spearheaded migration of 3 major CRM applications from AngularJS to Angular, establishing component-based architecture and reusable libraries'
            },            {
              title: 'Distributed Architecture Implementation',
              description: 'Designed and implemented scalable distributed services architecture with independent deployment capabilities serving 10,000+ concurrent users'
            },            {
              title: 'Legacy Migration',
              description: 'Transitioned monolithic .NET Framework applications to modular .NET Core services, enabling independent deployments and improved maintainability'
            }
          ]
        },
        {
          title: 'Performance & Optimization',
          achievements: [            {
              title: 'Database Excellence',
              description: 'Designed optimized schemas and performance-tuned 50+ stored procedures using execution plan analysis, achieving significant performance improvements in critical query paths'
            },            {
              title: 'System Scalability',
              description: 'Resolved critical resource contention through parallel processing implementation in Windows services, significantly improving system throughput'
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
            },            {
              title: 'WPF Applications',
              description: 'Developed 3 campaign monitoring applications with 2-year migration cycle to .NET Core'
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
      technologies: 'C#, ASP.NET Core, ASP.NET MVC, ASP.NET WebForms, Angular 17, AngularJS, TypeScript, JavaScript, SQL Server, DAAB/Microsoft Enterprise Library, WCF (2014-2019), Azure DevOps, WPF, Windows Services, Silverlight, AppDynamics, REST APIs, Azure Cognitive Services, Microservices Architecture, Distributed Systems, Service-Oriented Architecture, API Design'
    },    {
      company: 'Wairbut S.A',
      location: 'Madrid, Spain',
      period: 'Sept 2000 - February 2013 (12+ years)',
      role: 'Programmer Analyst',
      description: 'IT consulting company serving Spanish government ministries, including Tragsatec, Indra, SETSI (Secretariat of Telecommunications and Digital Infrastructure), National Statistics Institute (INE), and the Public Health Department of the Community of Madrid, as well as enterprise clients and others',
      categories: [
        {
          title: 'Major Projects',
          achievements: [
            {
              title: 'Animal Health Inspection System (2011)',
              description: 'Team lead for cattle traceability system (Government of Aragon) using WPF 3.5, C#, NHibernate with MVVM, IoC patterns'
            },
            {
              title: 'Einfosagex Platform (2008-2013)',
              description: 'Architect for dual-system solution (Government of Extremadura) combining tablet-based WPF tools with web management portal'
            },            {
              title: 'Enterprise Portfolio',
              description: 'Led development of multiple .NET projects across Spanish Government ministries following Métrica 3 methodology and EC compliance'
            }
          ]
        }
      ],
      technologies: 'C#, VB.NET, WPF, ASP.NET, SQL Server, Oracle, Entity Framework, NHibernate, WebServices'
    }
  ];
}
