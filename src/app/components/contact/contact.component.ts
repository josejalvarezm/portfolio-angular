import { Component, OnInit, OnDestroy, signal, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule } from '@clr/angular';
import { RouterModule } from '@angular/router';
import { Subscription, finalize } from 'rxjs';
import { ContactService, ContactInfo } from '../../services/contact.service';
import { TurnstileComponent } from '../turnstile/turnstile.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ClarityModule, RouterModule, TurnstileComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent implements OnInit, OnDestroy {
  @ViewChild(TurnstileComponent) turnstileComponent?: TurnstileComponent;
  
  contactInfo: ContactInfo | null = null;
  isLoading = signal<boolean>(false); // Use Angular signal
  loadingError = signal<boolean>(false); // Use Angular signal
  turnstileToken = signal<string | null>(null); // Track Turnstile token
  private subscription = new Subscription();

  constructor(private contactService: ContactService) {}

  ngOnInit(): void {
    this.loadContactInfo();
  }

  private loadContactInfo(): void {
    this.isLoading.set(true);
    this.loadingError.set(false); // Reset error state on a new attempt

    this.subscription.add(
      this.contactService.getContactInfo().pipe(
        // 1. This ALWAYS runs, turning off the spinner.
        finalize(() => this.isLoading.set(false))
      ).subscribe({
        next: (contactInfo) => {
          this.contactInfo = contactInfo;
          if(contactInfo){
            this.isLoading.set(false);
          }
        },
        error: (error) => {
          // 2. This ONLY runs on failure, turning on the error flag.
          this.loadingError.set(true);
          console.error('Error loading contact info:', error);
        }
      })
    );
  }


  // Method to retry loading contact info
  retryLoadContactInfo(): void {
    this.loadContactInfo();
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  // Method to open email client using service-generated mailto link
  openEmailClient(): void {
    if (!this.contactInfo) {
      return;
    }

    // Check if Turnstile token is present
    if (!this.turnstileToken()) {
      alert('Please complete the verification (Turnstile) before sending an email.');
      return;
    }

    this.contactService.getEmailDefaults().subscribe({
      next: (defaults) => {
        if (defaults) {
          const email = this.contactInfo?.email || '';
          const subject = encodeURIComponent(defaults.subject);
          // Fix: Process escaped newlines before encoding
          const processedBody = defaults.body.replace(/\\n/g, '\n');
          const body = encodeURIComponent(processedBody);

          const mailtoLink = `mailto:${email}?subject=${subject}&body=${body}`;
          window.open(mailtoLink, '_self');
          
          // Reset Turnstile after successful email open
          this.turnstileComponent?.reset();
        }
      },
      error: (error) => {
        console.error('Error getting email defaults:', error);
        // Fallback to basic email without template
        const email = this.contactInfo?.email || '';
        window.open(`mailto:${email}`, '_self');
        
        // Reset Turnstile after successful email open
        this.turnstileComponent?.reset();
      }
    });
  }

  /**
   * Handle Turnstile token change
   */
  onTurnstileTokenChange(token: string | null): void {
    this.turnstileToken.set(token);
  }

}
