import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule, ClrIconModule } from '@clr/angular';
import { RouterModule } from '@angular/router';
import {
  ClarityIcons,
  userIcon,
  codeIcon,
  briefcaseIcon,
  envelopeIcon,
  searchIcon,
  organizationIcon,
  talkBubblesIcon,
  bullseyeIcon,
  libraryIcon,
  thinClientIcon,
  phoneHandsetIcon,
  mapMarkerIcon,
  networkGlobeIcon,
  refreshIcon,
  shieldIcon,
  boltIcon
} from '@cds/core/icon';

// Register the icons
ClarityIcons.addIcons(
  userIcon,
  codeIcon,
  briefcaseIcon,
  envelopeIcon,
  searchIcon,
  organizationIcon,
  talkBubblesIcon,
  bullseyeIcon,
  libraryIcon,
  thinClientIcon,
  phoneHandsetIcon,
  mapMarkerIcon,
  networkGlobeIcon,
  refreshIcon,
  shieldIcon,
  boltIcon
);

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ClarityModule, RouterModule, ClrIconModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  profileData = {
    name: 'Jose Joaquín Álvarez Muñoz',
    title: 'Senior Full-Stack Software Developer',
    summary: 'Senior Full-Stack Software Developer specializing in C#, ASP.NET Core, Angular and SQL Server for mission-critical CRM platforms. Skilled in full-stack development, system architecture, and CRM system implementation, I transform complex technical challenges into user-centered solutions with a focus on quality, security, and compliance. Experienced in both collaborative and independent problem-solving, I have successfully worked remotely for the past five years, delivering impactful results.'
  };

  // Steps for the onboarding component
  onboardingSteps = [
    {
      title: 'Welcome',
      description: 'I\'m Jose Joaquín Álvarez Muñoz, a Senior Full-Stack Software Developer with expertise in building mission-critical applications.',
      icon: 'user'
    },
    {
      title: 'My Expertise',
      description: 'I specialize in C#, ASP.NET Core, Angular, and SQL Server, with a focus on CRM platforms and enterprise solutions.',
      icon: 'code'
    },
    {
      title: 'Experience',
      description: 'With over 10 years of experience, I\'ve delivered robust solutions for organizations including The Conservative Party and various enterprises.',
      icon: 'briefcase'
    },
    {
      title: 'Let\'s Connect',
      description: 'Explore my CV to learn more about my skills and experience, or contact me directly to discuss how I can help with your project.',
      icon: 'envelope'
    }
  ];

  // Current active step index
  currentStepIndex = 0;

  // Method to navigate to a specific step
  goToStep(index: number): void {
    if (index >= 0 && index < this.onboardingSteps.length) {
      this.currentStepIndex = index;
    }
  }

  // Method to navigate to the next step
  nextStep(): void {
    if (this.currentStepIndex < this.onboardingSteps.length - 1) {
      this.currentStepIndex++;
    }
  }
  // Method to navigate to the previous step
  previousStep(): void {
    if (this.currentStepIndex > 0) {
      this.currentStepIndex--;
    }
  }
  // Method to open email client
  openEmailClient(): void {
    const email = '{YOUR_EMAIL}';
    const subject = 'Professional Inquiry';
    const body = 'Hello Jose,\n\nI found your profile and would like to discuss...';
    
    const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoLink, '_self');
  }

  // Method to scroll to features section
  scrollToFeatures(): void {
    const featuresElement = document.getElementById('features');
    if (featuresElement) {
      featuresElement.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
