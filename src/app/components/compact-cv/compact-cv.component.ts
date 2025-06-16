import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule } from '@clr/angular';
import { CvService } from '../../services/cv.service';
import {
  ClarityIcons,
  downloadIcon,
  printerIcon,
  fileIcon,
  worldIcon
} from '@cds/core/icon';

// Register the icons
ClarityIcons.addIcons(
  downloadIcon,
  printerIcon,
  fileIcon,
  worldIcon
);

@Component({
  selector: 'app-compact-cv',
  standalone: true,
  imports: [CommonModule, ClarityModule],
  templateUrl: './compact-cv.component.html',
  styleUrl: './compact-cv.component.css'
})
export class CompactCvComponent {

  constructor(private cvService: CvService) {}

  downloadTextCV(): void {
    this.cvService.downloadTextCV();
  }

  downloadHtmlCV(): void {
    this.cvService.downloadHtmlCV();
  }

  openPrintableCV(): void {
    this.cvService.openPrintableCV();
  }

  getCVData() {
    return this.cvService.getCVData();
  }

  getCurrentDate(): string {
    return new Date().toLocaleDateString('en-GB');
  }
}
