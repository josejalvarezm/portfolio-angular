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
export class EducationComponent {  education = {
    institution: 'University of Oviedo',
    degree: 'Engineering Studies - Merchant Fleet Chief Engineer. ',
    location: 'Oviedo, Spain',
    focusAreas: [
      'Software Methodology',
      'Mathematical Analysis', 
      'Electronics'
    ],
    description: 'Engineering education providing strong foundation in software methodology, mathematical analysis, and electronics. This academic background established the analytical thinking and problem-solving skills essential throughout my 24+ year software development career.'
  };
}
