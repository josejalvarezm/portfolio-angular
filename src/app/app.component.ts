import { Component, OnInit, AfterViewInit } from '@angular/core';
import { ClarityModule, ClrIconModule } from '@clr/angular';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import {
  ClarityIcons,
  userIcon,
  cogIcon,
  homeIcon,
  vmBugIcon,
  sunIcon,
  moonIcon,
  codeIcon,
  briefcaseIcon,
  bookIcon,
  envelopeIcon,
  printerIcon,
  phoneHandsetIcon,
  networkGlobeIcon,
  clockIcon,
  mapMarkerIcon,
  barsIcon
} from '@cds/core/icon';
import {ThemeToggleComponent} from './shared/theme-toggle.component';

// Register the icons
ClarityIcons.addIcons(
  userIcon,
  cogIcon,
  homeIcon,
  vmBugIcon,
  sunIcon,
  moonIcon,
  codeIcon,
  briefcaseIcon,
  bookIcon,
  envelopeIcon,
  printerIcon,
  phoneHandsetIcon,
  networkGlobeIcon,
  clockIcon,
  mapMarkerIcon,
  barsIcon
);

@Component({
  selector: 'app-root',
  imports: [ClarityModule, RouterModule, CommonModule, ClrIconModule, ThemeToggleComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit, AfterViewInit {  title = 'Jose Joaquín Álvarez Muñoz - CV';
  isDarkTheme = true;
  isLoading = true;
  isContentLoaded = false;
  isNavCollapsed = false;
  isMobile = false;

  constructor(private router: Router) {
    // Initialize navigation state based on screen size
    this.checkScreenSize();
    // Listen for window resize events
    window.addEventListener('resize', () => this.checkScreenSize());
  }

  ngOnInit() {
    // Set initial theme
    document.body.setAttribute('cds-theme', this.isDarkTheme ? 'dark' : 'light');

    // Listen for navigation end events
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      // Small delay to ensure component is fully rendered
      setTimeout(() => {
        this.isContentLoaded = true;
        this.isLoading = false;
      }, 150);
    });
  }

  ngAfterViewInit() {
    // Hide initial loading after view is initialized
    setTimeout(() => {
      this.isLoading = false;
      this.isContentLoaded = true;
    }, 300);
  }
  toggleTheme() {
    this.isDarkTheme = !this.isDarkTheme;
    document.body.setAttribute('cds-theme', this.isDarkTheme ? 'dark' : 'light');
  }  toggleVerticalNav() {
    this.isNavCollapsed = !this.isNavCollapsed;

    // Prevent body scroll when navigation is open on mobile
    if (this.isMobile) {
      if (!this.isNavCollapsed) {
        document.body.classList.add('nav-open');
      } else {
        document.body.classList.remove('nav-open');
      }
    }

    // Debug logging
    console.log('Navigation toggled:', {
      isNavCollapsed: this.isNavCollapsed,
      isMobile: this.isMobile,
      bodyClasses: document.body.className
    });
  }

  onNavCollapsedChange(collapsed: boolean) {
    this.isNavCollapsed = collapsed;

    // Handle mobile-specific behavior when nav is collapsed/expanded
    if (this.isMobile) {
      if (!collapsed) {
        // Navigation opened on mobile
        document.body.classList.add('nav-open');
      } else {
        // Navigation collapsed on mobile - show hamburger again
        document.body.classList.remove('nav-open');
      }
    }

    // Enhanced debug logging
    console.log('Navigation collapsed state changed:', {
      collapsed,
      isMobile: this.isMobile,
      isNavCollapsed: this.isNavCollapsed,
      bodyClasses: document.body.className,
      navElement: document.querySelector('clr-vertical-nav')?.className || 'Not found'
    });
  }
  checkScreenSize() {
    const isMobileScreen = window.innerWidth <= 768;
    this.isMobile = isMobileScreen;
    // On mobile, start with navigation collapsed
    // On desktop, start with navigation expanded
    this.isNavCollapsed = isMobileScreen;

    // Enhanced debug logging
    console.log('Screen size check:', {
      windowWidth: window.innerWidth,
      isMobile: this.isMobile,
      isNavCollapsed: this.isNavCollapsed,
      bodyClasses: document.body.className,
      navElement: document.querySelector('clr-vertical-nav')?.className || 'Not found'
    });

    // Remove body scroll lock when switching to desktop
    if (!isMobileScreen) {
      document.body.classList.remove('nav-open');
    }
  }

  closeNavOnMobile() {
    if (this.isMobile) {
      this.isNavCollapsed = true;
      document.body.classList.remove('nav-open');

      // Debug logging
      console.log('Closing nav on mobile:', {
        isNavCollapsed: this.isNavCollapsed,
        isMobile: this.isMobile,
        bodyClasses: document.body.className,
        navElement: document.querySelector('clr-vertical-nav')?.className || 'Not found'
      });
    }
  }

  printCV() {
    window.print();
  }
}
