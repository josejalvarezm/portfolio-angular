import { Component } from '@angular/core';
import { ClarityModule } from '@clr/angular';
import { ClarityIcons, homeIcon, cogIcon, userIcon, vmBugIcon } from '@cds/core/icon';

// Register the icons
ClarityIcons.addIcons(homeIcon, cogIcon, userIcon, vmBugIcon);

@Component({
  selector: 'app-root',
  imports: [ClarityModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'MyCV';
}
