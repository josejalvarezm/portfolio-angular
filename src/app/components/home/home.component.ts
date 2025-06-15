import { Component} from '@angular/core';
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
import {ThemedImageComponent} from '../../shared/themed-image/themed-image.component';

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
  imports: [CommonModule, ClarityModule, RouterModule, ClrIconModule, ThemedImageComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  // encapsulation: ViewEncapsulation.None,
})
export class HomeComponent {  profileData = {
    name: 'Jose Joaquín Álvarez Muñoz',
    title: 'Senior Full-Stack Software Developer',
    summary: 'Experienced full-stack developer focused on delivering high-quality, scalable solutions that drive business success. I excel at transforming complex requirements into elegant technical solutions while maintaining strong collaboration with stakeholders and development teams.'
  };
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
      // Set focus to the features heading for screen readers
      setTimeout(() => {
        const featuresHeading = document.getElementById('features-heading');
        if (featuresHeading) {
          featuresHeading.focus();
        }
      }, 500); // Wait for smooth scroll to complete
    }
  }
}
