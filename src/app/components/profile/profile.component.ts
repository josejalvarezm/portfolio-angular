import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule } from '@clr/angular';
import { CdsCardModule } from '@cds/angular/card';
import { CdsDividerModule } from '@cds/angular/divider';
import { CvService, CVData } from '../../services/cv.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ClarityModule, CdsCardModule, CdsDividerModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  profileData: {
    name: string;
    title: string;
    email: string;
    portfolio?: string;
    phone: string;
    linkedin: string;
    location: string;
    workAuth: string;
    preference: string;
    summary: string;
    keyAchievements: string[];
    aiCaseStudy?: any;
    professionalDifferentiators: string[];
  };
  cvData: CVData;
  
  constructor(private cvService: CvService) {
    this.cvData = this.cvService.getCVData();
    this.profileData = {
      name: this.cvData.personalInfo.name,
      title: this.cvData.personalInfo.title,
      email: this.cvData.personalInfo.email,
      portfolio: this.cvData.personalInfo.portfolio,
      phone: '+44 07498 316052',
      linkedin: this.cvData.personalInfo.linkedin,
      location: this.cvData.personalInfo.location,
      workAuth: this.cvData.personalInfo.workAuth,
      preference: this.cvData.personalInfo.preference,
      summary: this.cvData.summary,
      keyAchievements: this.cvData.keyAchievements,
      aiCaseStudy: this.cvData.aiCaseStudy,
      professionalDifferentiators: this.cvData.professionalDifferentiators
    };
  }
}
