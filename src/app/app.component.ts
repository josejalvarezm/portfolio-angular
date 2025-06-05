import { Component, OnInit, AfterViewInit } from '@angular/core';
import { ClarityModule } from '@clr/angular';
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
  imports: [ClarityModule, RouterModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit, AfterViewInit {
  title = 'Jose Joaquín Álvarez Muñoz - CV';
  isDarkTheme = true;
  isLoading = true;
  isContentLoaded = false;
  isNavCollapsed = false;

  constructor(private router: Router) {
    // Initialize navigation state based on screen size
    this.checkScreenSize();
    // Listen for window resize events
    window.addEventListener('resize', () => this.checkScreenSize());
  }

  ngOnInit() {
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
  }
  toggleVerticalNav() {
    this.isNavCollapsed = !this.isNavCollapsed;
  }

  checkScreenSize() {
    // Collapse navigation on mobile screens
    this.isNavCollapsed = window.innerWidth <= 768;
  }

  printCV() {
    window.print();
  }
}
