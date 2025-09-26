import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule } from '@clr/angular';
import { CdsCardModule } from '@cds/angular/card';
import { CdsDividerModule } from '@cds/angular/divider';
import { ActivatedRoute } from '@angular/router';
import { ProfileService } from '../../services/profile.service';
import { ProfileData } from '../../models/cv-api.interfaces';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ClarityModule, CdsCardModule, CdsDividerModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {
  profileData: ProfileData | null = null;
  
  constructor(
    private profileService: ProfileService,
    private route: ActivatedRoute
  ) {}

  async ngOnInit(): Promise<void> {
    // Get resolved data from route
    const resolvedData = this.route.snapshot.data['data'];
    if (resolvedData && resolvedData.profileContent) {
      this.profileData = resolvedData.profileContent;
    } else {
      // Fallback to service loading if resolve failed
      this.profileData = await this.profileService.waitForData();
    }
  }
}
