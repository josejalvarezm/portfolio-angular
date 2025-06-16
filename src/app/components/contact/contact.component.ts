import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule } from '@clr/angular';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ClarityModule, RouterModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  contactInfo = {
    name: 'Jose Joaquín Álvarez Muñoz',
    phone: '+4407498316052',
    email: '{YOUR_EMAIL}',
    linkedin: 'https://www.linkedin.com/in/jose-joaquin-alvarez-munoz-5330b72a',
    availability: '2 weeks\' notice',
    residency: 'Indefinite Leave to Remain (ILR) in the UK, fully authorized to live and work',
    address: '8 Bletchingley Road, Merstham, RH1 3PH'
  };

  // Method to open email client
  openEmailClient(): void {
    const email = '{YOUR_EMAIL}';
    const subject = 'Professional Inquiry';
    const body = 'Hello Jose,\n\nI found your profile and would like to discuss...';

    const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoLink, '_self');
  }
}
