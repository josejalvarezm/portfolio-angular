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
    residency: 'Indefinite Leave to Remain (ILR) in the UK, fully authorized to live and work',
    address: '8 Bletchingley Road, Merstham, RH1 3PH',
    phone: '+4407498316052',
    email: '{YOUR_EMAIL}',
    availability: '2 weeks\' notice',
    linkedin: 'https://www.linkedin.com/in/jose-joaquin-alvarez-munoz-5330b72a',
    summary: 'Senior Full-Stack Software Developer specializing in C#, ASP.NET Core, Angular and SQL Server for mission-critical CRM platforms. Skilled in full-stack development, system architecture, and CRM system implementation, I transform complex technical challenges into user-centered solutions with a focus on quality, security, and compliance. Experienced in both collaborative and independent problem-solving, I have successfully worked remotely for the past five years, delivering impactful results.'
  };
}
