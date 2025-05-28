import { Component } from '@angular/core';
import { ClarityModule } from '@clr/angular';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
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
  mapMarkerIcon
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
  mapMarkerIcon
);

@Component({
  selector: 'app-root',
  imports: [ClarityModule, RouterModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Jose Joaquín Álvarez Muñoz - CV';
  isDarkTheme = false;

  toggleTheme() {
    this.isDarkTheme = !this.isDarkTheme;
    document.body.setAttribute('cds-theme', this.isDarkTheme ? 'dark' : 'light');
  }

  printCV() {
    window.print();
  }
}
