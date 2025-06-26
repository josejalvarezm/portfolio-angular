import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule } from '@clr/angular';
import { CdsCardModule } from '@cds/angular/card';
import { CdsDividerModule } from '@cds/angular/divider';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ClarityModule, CdsCardModule, CdsDividerModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {  profileData = {
    name: 'Jose Joaquín Álvarez Muñoz',
    title: 'Senior Full-Stack Software Developer',
    email: '{YOUR_EMAIL}',
    phone: '+44 07498 316052',
    linkedin: 'https://www.linkedin.com/in/jose-joaquin-alvarez-munoz-5330b72a',
    location: 'Merstham, UK',
    workAuth: 'UK Indefinite Leave to Remain - Fully authorized to work',
    summary: 'Senior Full-Stack Developer with 24+ years of experience delivering mission-critical systems for political organizations and enterprise clients. Expert in C#/.NET ecosystem, Angular, and SQL Server with demonstrated success in modernizing legacy systems, implementing microservices architecture, optimizing database performance, and architecting scalable solutions. Proven adaptability through multiple technology evolution cycles, from VB6 to modern web technologies, with a track record of successful system migrations and performance improvements in high-stakes environments.',    keyAchievements: [
      'Contributed to 4 major platform migrations (Silverlight → WebForms/MVC → AngularJS → Angular 17+)',
      'Modernized 3 major CRM applications, reducing page load times by 40%',
      'Optimized 50+ stored procedures, improving query performance by up to 300%',
      'Delivered 30+ enterprise applications for Spanish Government ministries',
      'Designed and implemented scalable microservices architecture at CCHQ serving 10,000+ concurrent users',
      'Successfully migrated monolithic .NET Framework systems to modular .NET Core architecture'
    ],
    professionalDifferentiators: [
      'Technology Evolution Specialist: Proven adaptability through 4 major platform transitions over 24 years',
      'Government & Enterprise Security: Deep experience with secure, compliant systems for sensitive environments',
      'Performance Optimization Expert: Database tuning and system scalability specialist',
      'Remote Collaboration Veteran: 5+ years successful remote work with distributed teams',
      'Microservices Architecture Expert: Extensive experience with microservices and scalable design patterns, with active research in modern message queuing systems'
    ]
  };
}
