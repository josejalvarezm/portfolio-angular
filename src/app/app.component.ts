import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ClarityModule } from '@clr/angular';
import { ClarityIcons, homeIcon, cogIcon, userIcon, vmBugIcon } from '@cds/core/icon';

// Register the icons
ClarityIcons.addIcons(homeIcon, cogIcon, userIcon, vmBugIcon);

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ClarityModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'MyCV';
}
