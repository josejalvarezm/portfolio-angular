import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule } from '@clr/angular';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ClarityModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  profileData = {
    name: 'Jose Joaquín Álvarez Muñoz',
    title: 'Senior Full-Stack Software Developer',
    email: '{YOUR_EMAIL}',
    phone: '+44 07498 316052',
    linkedin: 'https://www.linkedin.com/in/jose-joaquin-alvarez-munoz-5330b72a',
    location: 'Merstham, UK',
    workAuth: 'UK Indefinite Leave to Remain - Fully authorized to work',
    summary: 'Senior Full-Stack Developer with 15+ years of experience building mission-critical systems for political organizations and enterprise clients. Specialized in the C#/.NET ecosystem, Angular, and SQL Server with proven expertise in modernizing legacy systems, optimizing database performance, and delivering scalable solutions. Successfully navigated multiple technology evolution cycles, demonstrating exceptional adaptability in rapidly changing technical landscapes while maintaining system reliability for thousands of active users.',    keyAchievements: [
      'Contributed to technical evolution through 4 major platform migrations (Angular 17 ← AngularJS ← WebForms/MVC ← Silverlight)',
      'Modernized 3 major CRM applications, reducing page load times by 40%',
      'Optimized 50+ stored procedures, improving query performance by up to 300%',
      'Delivered 30+ enterprise applications for Spanish Government ministries',
      'Successfully migrated monolithic .NET Framework systems to modular .NET Core architecture'
    ],professionalDifferentiators: [
      'Cross-Platform Evolution Leadership: Successfully guided teams through 4 major technology transitions while maintaining business continuity',
      'Enterprise Security Architecture: Designed and implemented secure systems meeting government compliance standards for sensitive data handling',
      'High-Performance Database Engineering: Advanced T-SQL optimization and stored procedure tuning achieving 300% performance improvements',
      'Global Remote Leadership: Mentored international development teams across multiple time zones with proven project delivery success',
      'Emerging Technology Research: Active exploration of cloud-native architectures, microservices patterns, and modern development practices'
    ]
  };
}
