import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule } from '@clr/angular';
import { RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { ContactService, ContactInfo } from '../../services/contact.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ClarityModule, RouterModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent implements OnInit, OnDestroy {
  contactInfo: ContactInfo | null = null;
  private subscription = new Subscription();

  constructor(private contactService: ContactService) {}

  ngOnInit(): void {
    this.subscription.add(
      this.contactService.getContactInfo().subscribe({
        next: (contactInfo) => {
          this.contactInfo = contactInfo;
        },
        error: (error) => {
          console.error('Error loading contact info:', error);
        }
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  // Method to open email client using service-generated mailto link
  openEmailClient(): void {
    this.contactService.generateMailtoLink().subscribe({
      next: (mailtoLink) => {
        if (mailtoLink) {
          window.open(mailtoLink, '_self');
        }
      },
      error: (error) => {
        console.error('Error generating mailto link:', error);
      }
    });
  }
}
