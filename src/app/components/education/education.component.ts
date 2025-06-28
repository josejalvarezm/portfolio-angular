import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule } from '@clr/angular';
import { Subscription } from 'rxjs';
import { EducationService, Education } from '../../services/education.service';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule, ClarityModule],
  templateUrl: './education.component.html',
  styleUrl: './education.component.css'
})
export class EducationComponent implements OnInit, OnDestroy {
  education: Education | null = null;
  private subscription = new Subscription();

  constructor(private educationService: EducationService) {}

  ngOnInit(): void {
    this.subscription.add(
      this.educationService.getEducation().subscribe({
        next: (education) => {
          this.education = education;
        },
        error: (error) => {
          console.error('Error loading education:', error);
        }
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
