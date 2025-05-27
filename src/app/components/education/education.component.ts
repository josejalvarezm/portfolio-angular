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
    degree: 'Engineering Studies',
    location: 'Oviedo, Spain',
    focusAreas: [
      'Software Methodology',
      'Mathematical Analysis', 
      'Electronics',
      'Physics',
      'Algebra'
    ],
    description: 'Comprehensive engineering education providing strong foundation in software development methodologies, mathematical analysis, and technical systems design. This academic background established the analytical thinking and problem-solving skills that have been essential throughout my 15+ year software development career.'
  };
}
