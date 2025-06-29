import { Injectable } from '@angular/core';

export interface ProfileData {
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
  aiCaseStudy?: {
    title: string;
    period: string;
    liveUrl: string;
    description: string;
    results: string[];
    technicalImplementation: string[];
    businessImpact: string[];
    conclusion: string;
  };
  professionalDifferentiators: string[];
}

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  private profileData: ProfileData | null = null;

  constructor() {
    this.loadProfileData();
  }

  private async loadProfileData(): Promise<void> {
    try {
      const response = await fetch('/assets/data/profile-content.json');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      this.profileData = await response.json();
    } catch (error) {
      console.error('Error loading profile data:', error);
      // Fallback to empty data structure
      this.profileData = {
        name: '',
        title: '',
        email: '',
        phone: '',
        linkedin: '',
        location: '',
        workAuth: '',
        preference: '',
        summary: '',
        keyAchievements: [],
        professionalDifferentiators: []
      };
    }
  }

  getProfileData(): ProfileData | null {
    return this.profileData;
  }

  async waitForData(): Promise<ProfileData> {
    while (this.profileData === null) {
      await new Promise(resolve => setTimeout(resolve, 10));
    }
    return this.profileData;
  }
}
