import { Component, CUSTOM_ELEMENTS_SCHEMA, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule, ClrIconModule, ClrTimelineLayout, ClrTimelineStepState } from '@clr/angular';
import { CdsCardModule } from '@cds/angular/card';
import { CdsDividerModule } from '@cds/angular/divider';
import { CdsBadgeModule } from '@cds/angular/badge';
import { CdsTagModule } from '@cds/angular/tag';
import {
  ClarityIcons,
  rackServerIcon,
  displayIcon,
  nodesIcon,
  dataClusterIcon,
  cloudIcon,
  archiveIcon,
  buildingIcon,
  talkBubblesIcon,
  computerIcon,
  storageIcon,
  flaskIcon,
  timelineIcon,
  bullseyeIcon,
  fileGroupIcon,
  starIcon,
  layersIcon,
  codeIcon,
  certificateIcon,
  targetIcon,
  crownIcon,
  historyIcon
} from '@cds/core/icon';
import { 
  TechnologiesService,
  type HeroSkill,
  type EnhancedTechnologyCategory,
  type LearningItem,
  type Achievement,
  type TechnologyItem,
  type TechnicalExpertise,
  type TechnologyEvolution,
  type ResearchItem,
  type TechnologyEra
} from '../../services/technologies.service';
/**
 * Technologies Component
 *
 * Displays the developer's technical skills, expertise, and technology evolution over time.
 * Features:
 * - Core technology stack with experience levels
 * - Detailed technical expertise by category (frontend, backend, database, etc.)
 * - Technology evolution timeline
 * - Current research and proof of concept projects
 *
 * Uses Clarity Design System components for UI presentation.
 */
@Component({
  selector: 'app-technologies',
  standalone: true,
  imports: [CommonModule, ClarityModule, ClrIconModule, CdsCardModule, CdsDividerModule, CdsBadgeModule, CdsTagModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './technologies.component.html',
  styleUrls: ['./technologies.component.css']
})
export class TechnologiesComponent implements OnInit {
  /** Flag to track if the current view is on a mobile device */
  isMobile = false;

  // Timeline enums for template
  ClrTimelineLayout = ClrTimelineLayout;
  ClrTimelineStepState = ClrTimelineStepState;  /**
   * Constructor - registers Clarity icons and initializes technologies service
   */
  constructor(private technologiesService: TechnologiesService) {
    ClarityIcons.addIcons(
      rackServerIcon,
      displayIcon,
      nodesIcon,
      dataClusterIcon,
      cloudIcon,
      archiveIcon,
      buildingIcon,
      talkBubblesIcon,
      computerIcon,
      storageIcon,
      flaskIcon,
      timelineIcon,
      bullseyeIcon,
      fileGroupIcon,
      starIcon,
      layersIcon,
      codeIcon,
      certificateIcon,
      targetIcon,
      crownIcon,
      historyIcon
    );
  }

  /**
   * Initialize component - load data from service and check screen size
   */
  ngOnInit(): void {
    this.loadTechnologiesData();
    this.checkScreenSize();
  }

  /**
   * Load all technologies data from the service
   */
  private loadTechnologiesData(): void {
    this.technologiesService.getHeroSkills().subscribe(data => this.heroSkills = data);
    this.technologiesService.getTechnologyCategories().subscribe(data => this.technologyCategories = data);
    this.technologiesService.getCurrentlyLearning().subscribe(data => this.currentlyLearning = data);
    this.technologiesService.getKeyAchievements().subscribe(data => this.keyAchievements = data);
    this.technologiesService.getCoreStack().subscribe(data => this.coreStack = data);
    this.technologiesService.getTechnicalExpertise().subscribe(data => this.technicalExpertise = data);
    this.technologiesService.getTechnologyEvolution().subscribe(data => this.technologyEvolution = data);
    this.technologiesService.getCurrentResearch().subscribe(data => this.currentResearch = data);
    this.technologiesService.getTechnologyEras().subscribe(data => this.technologyEras = data);
  }

  /**
   * Listen for window resize events to update mobile status
   */
  @HostListener('window:resize', ['$event'])
  onResize(): void {
    this.checkScreenSize();
  }

  /**
   * Check if the current screen size is mobile
   * Uses Bootstrap's small breakpoint (575px)
   */
  private checkScreenSize(): void {
    this.isMobile = window.innerWidth <= 575; // Bootstrap's small breakpoint, covers mobile devices including 375px
  }

  // Data properties - populated from technologies service
  heroSkills: HeroSkill[] = [];
  technologyCategories: EnhancedTechnologyCategory[] = [];
  currentlyLearning: LearningItem[] = [];
  keyAchievements: Achievement[] = [];
  coreStack: TechnologyItem[] = [];
  technicalExpertise: TechnicalExpertise = {
    frontend: [],
    backend: [],
    database: [],
    cloudDevOps: [],
    legacy: []
  };
  technologyEvolution: TechnologyEvolution[] = [];
  currentResearch: ResearchItem[] = [];
  technologyEras: TechnologyEra[] = [];

  /**
   * Get unique research categories from the currentResearch array
   * @returns Array of unique category names
   */
  getResearchCategories(): string[] {
    return [...new Set(this.currentResearch.map(tech => tech.category))];
  }

  /**
   * Filter research items by category
   * @param category The category to filter by
   * @returns Array of research items in the specified category
   */
  getResearchByCategory(category: string): ResearchItem[] {
    return this.currentResearch.filter(tech => tech.category === category);
  }
}
