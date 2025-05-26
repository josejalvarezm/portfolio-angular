import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule } from '@clr/angular';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule, ClarityModule],
  templateUrl: './education.component.html',
  styleUrl: './education.component.css'
})
export class EducationComponent {
  education = {
    institution: 'University of Oviedo',
    degree: 'Engineering with focus on Software Methodology, Algebra, Mathematical Analysis, Electronics and Physics',
    location: 'Oviedo, Spain'
  };
}
