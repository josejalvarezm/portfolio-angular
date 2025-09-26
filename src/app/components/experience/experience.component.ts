import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule } from '@clr/angular';
import { ClrTimelineLayout, ClrTimelineStepState } from '@clr/angular';
import { Subscription } from 'rxjs';
import { ExperienceService } from '../../services/experience.service';
import { Experience } from '../../models/cv-api.interfaces';
import {
  ClarityIcons,
  briefcaseIcon,
  mapMarkerIcon,
  userIcon,
  bullseyeIcon,
  thinClientIcon,
  calendarIcon
} from '@cds/core/icon';

// Register the icons
ClarityIcons.addIcons(
  briefcaseIcon,
  mapMarkerIcon,
  userIcon,
  bullseyeIcon,
  thinClientIcon,
  calendarIcon
);

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, ClarityModule],
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css']
})
export class ExperienceComponent implements OnInit, OnDestroy {
  ClrTimelineLayout = ClrTimelineLayout;
  ClrTimelineStepState = ClrTimelineStepState;

  experiences: Experience[] = [];
  private subscription = new Subscription();

  constructor(private experienceService: ExperienceService) {}

  ngOnInit(): void {
    this.subscription.add(
      this.experienceService.getExperiences().subscribe({
        next: (experiences) => {
          this.experiences = experiences;
        },
        error: () => {
          // Error handling
        }
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
