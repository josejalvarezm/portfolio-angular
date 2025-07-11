import { Component, OnInit, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule } from '@clr/angular';
import { RouterModule } from '@angular/router';
import { Subscription, finalize, BehaviorSubject } from 'rxjs';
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
  isLoading$ = new BehaviorSubject<boolean>(false); // Use BehaviorSubject observable
  loadingError$ = new BehaviorSubject<boolean>(false); // Use BehaviorSubject observable
  private subscription = new Subscription();

  constructor(private contactService: ContactService) {}

  ngOnInit(): void {
    this.loadContactInfo();
  }

  private loadContactInfo(): void {
    this.isLoading$.next(true);
    this.loadingError$.next(false); // Reset error state on a new attempt

    this.subscription.add(
      this.contactService.getContactInfo().pipe(
        // 1. This ALWAYS runs, turning off the spinner.
        finalize(() => this.isLoading$.next(false)) 
      ).subscribe({
        next: (contactInfo) => {
          this.contactInfo = contactInfo;
          if(contactInfo){
            this.isLoading$.next(false);
          }
        },
        error: (error) => {
          // 2. This ONLY runs on failure, turning on the error flag.
          this.loadingError$.next(true); 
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
        }
      },
      error: (error) => {
        console.error('Error getting email defaults:', error);
        // Fallback to basic email without template
        const email = this.contactInfo?.email || '';
        window.open(`mailto:${email}`, '_self');
      }
    });
  }

}
