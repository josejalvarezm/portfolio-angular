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
    summary: 'Senior Full-Stack Developer with 15+ years of experience building mission-critical systems for political organizations and enterprise clients. Specialized in C#/.NET ecosystem, Angular, and SQL Server with proven expertise in modernizing legacy systems, optimizing database performance, and delivering scalable solutions. Successfully navigated multiple technology evolution cycles from Silverlight to modern Angular, demonstrating exceptional adaptability in rapidly changing technical landscapes. Currently serving thousands of users across political campaigns with high-availability, secure platforms.',
    keyAchievements: [
      'Contributed to technical evolution through 4 major platform migrations (Silverlight → WebForms/MVC → AngularJS → Angular 17)',
      'Modernized 3 major CRM applications, reducing page load times by 40%',
      'Optimized 50+ stored procedures, improving query performance by up to 300%',
      'Delivered 30+ enterprise applications for Spanish Government ministries',
      'Successfully migrated monolithic .NET Framework systems to modular .NET Core architecture'
    ],
    professionalDifferentiators: [
      'Technology Evolution Specialist: Proven track record adapting through 4 major platform transitions over 15 years',
      'Government & Enterprise Security: Deep experience with secure, compliant systems for sensitive environments',
      'Performance Optimization Expert: Database tuning and system scalability specialist',
      'Remote Collaboration Veteran: 5+ years successful remote work with distributed teams',
      'Continuous Learning: Active research in microservices, message queuing, and modern architectural patterns'
    ]
  };
}
