import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule, ClrModalModule } from '@clr/angular';
import { Subscription } from 'rxjs';
import { 
  AboutProjectService, 
  ProjectStats, 
  TechStackItem, 
  ArchitectureDecision, 
  ProjectFeature, 
  AICollaborationStory 
} from '../../services/about-project.service';
import {
  ClarityIcons,
  codeIcon,
  gridViewIcon,
  layersIcon,
  cloudIcon,
  buildingIcon,
  mobileIcon,
  moonIcon,
  boltIcon,
  accessibility1Icon,
  searchIcon,
  shieldCheckIcon,
  calendarIcon,
  refreshIcon,
  lightbulbIcon,
  successStandardIcon,
  heartIcon,
  worldIcon,
  popOutIcon,  infoCircleIcon,
  userIcon,
  cogIcon,
  twoWayArrowsIcon,
  timesCircleIcon,
  mapIcon,
  targetIcon,
  historyIcon,
  eyeIcon,
  envelopeIcon,
  clockIcon,
  timesIcon,
  checkIcon
} from '@cds/core/icon';

@Component({
  selector: 'app-about-project',
  standalone: true,
  imports: [CommonModule, ClarityModule, ClrModalModule],
  templateUrl: './about-project.component.html',
  styleUrl: './about-project.component.css'
})
export class AboutProjectComponent implements OnInit, OnDestroy {
  // Component properties
  projectStats: ProjectStats | null = null;
  techStack: TechStackItem[] = [];
  architectureDecisions: ArchitectureDecision[] = [];
  features: ProjectFeature[] = [];
  aiCollaborationStory: AICollaborationStory | null = null;
  githubUrl = '#';
  liveUrl = 'https://{YOUR_DOMAIN}';

  // Modal state
  showGitHubModal = false;

  private subscription = new Subscription();

  constructor(private aboutProjectService: AboutProjectService) {    // Register the icons
    ClarityIcons.addIcons(
      codeIcon,
      gridViewIcon,
      layersIcon,
      cloudIcon,
      buildingIcon,
      mobileIcon,
      moonIcon,
      boltIcon,
      accessibility1Icon,
      searchIcon,
      shieldCheckIcon,
      calendarIcon,
      refreshIcon,
      lightbulbIcon,
      successStandardIcon,
      heartIcon,
      worldIcon,
      popOutIcon,
      infoCircleIcon,
      userIcon,
      cogIcon,
      twoWayArrowsIcon,
      timesCircleIcon,
      mapIcon,
      targetIcon,
      historyIcon,
      eyeIcon,
      envelopeIcon,
      clockIcon,
      timesIcon,
      checkIcon
    );
  }

  ngOnInit(): void {
    // Load project stats
    this.subscription.add(
      this.aboutProjectService.getProjectStats().subscribe({
        next: (stats) => {
          this.projectStats = stats;
        },
        error: (error) => {
          console.error('Error loading project stats:', error);
        }
      })
    );

    // Load tech stack
    this.subscription.add(
      this.aboutProjectService.getTechStack().subscribe({
        next: (techStack) => {
          this.techStack = techStack;
        },
        error: (error) => {
          console.error('Error loading tech stack:', error);
        }
      })
    );

    // Load architecture decisions
    this.subscription.add(
      this.aboutProjectService.getArchitectureDecisions().subscribe({
        next: (decisions) => {
          this.architectureDecisions = decisions;
        },
        error: (error) => {
          console.error('Error loading architecture decisions:', error);
        }
      })
    );

    // Load features
    this.subscription.add(
      this.aboutProjectService.getFeatures().subscribe({
        next: (features) => {
          this.features = features;
        },
        error: (error) => {
          console.error('Error loading features:', error);
        }
      })
    );

    // Load AI collaboration story
    this.subscription.add(
      this.aboutProjectService.getAICollaborationStory().subscribe({
        next: (story) => {
          this.aiCollaborationStory = story;
        },
        error: (error) => {
          console.error('Error loading AI collaboration story:', error);
        }
      })
    );

    // Load URLs
    this.subscription.add(
      this.aboutProjectService.getUrls().subscribe({
        next: (urls) => {
          if (urls) {
            this.githubUrl = urls.github;
            this.liveUrl = urls.live;
          }
        },
        error: (error) => {
          console.error('Error loading URLs:', error);
        }
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }  // Method to handle GitHub link click
  onGitHubClick(event: Event): void {
    event.preventDefault();
    this.showGitHubModal = true;
  }
  // Method to close the modal
  closeGitHubModal(): void {
    this.showGitHubModal = false;
  }
}
