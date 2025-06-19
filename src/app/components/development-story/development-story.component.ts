import { Component, OnInit, AfterViewInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule } from '@clr/angular';
import { CdsCardModule } from '@cds/angular/card';
import { CdsBadgeModule } from '@cds/angular/badge';
import { 
  ClarityIcons,
  calendarIcon, 
  codeIcon, 
  clockIcon, 
  applicationIcon, 
  boltIcon,
  successStandardIcon,
  barChartIcon,
  warningStandardIcon,
  userIcon,
  computerIcon,
  accessibility1Icon,
  lightbulbIcon,
  targetIcon,
  checkCircleIcon
} from '@cds/core/icon';

interface MetricCard {
  icon: string;
  value: number;
  label: string;
  description: string;
  color: string;
}

interface DevelopmentPhase {
  phase: string;
  period: string;
  duration: string;
  commits: number;
  focusAreas: string[];
  aiContribution: number;
  humanContribution: number;
  keyAchievements: string[];
  technicalChallenges: string[];
}

interface TechDebtMetric {
  category: string;
  aiGenerated: number;
  humanIntroduced: number;
  collaborative: number;
  resolved: number;
  color: string;
}

interface CollaborationInsight {
  area: string;
  humanStrengths: string[];
  aiStrengths: string[];
  synergy: string;
  efficiency: number;
}

interface TimeAllocation {
  activity: string;
  aiHours: number;
  humanHours: number;
  percentage: number;
  color: string;
}

@Component({
  selector: 'app-development-story',
  standalone: true,
  imports: [
    CommonModule, 
    ClarityModule, 
    CdsCardModule, 
    CdsBadgeModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './development-story.component.html',
  styleUrl: './development-story.component.css'
})
export class DevelopmentStoryComponent implements OnInit, AfterViewInit {

  // Key Metrics for Hero Section
  keyMetrics: MetricCard[] = [
    {
      icon: 'calendar',
      value: 24,
      label: 'Project Days',
      description: 'Total development duration',
      color: 'var(--clr-color-primary-600)'
    },
    {
      icon: 'code',
      value: 324,
      label: 'Total Commits',
      description: 'Version control entries',
      color: 'var(--clr-color-success-600)'
    },
    {
      icon: 'clock',
      value: 160,
      label: 'Development Hours',
      description: 'Combined effort time',
      color: 'var(--clr-color-warning-600)'
    },
    {      icon: 'application',
      value: 11,
      label: 'Components Built',
      description: 'Angular components created',
      color: 'var(--clr-color-action-600)'
    },
    {
      icon: 'bolt',
      value: 30,
      label: 'Time Saved %',
      description: 'Efficiency improvement',
      color: 'var(--clr-color-danger-600)'
    },
    {
      icon: 'success-standard',
      value: 0,
      label: 'Production Bugs',
      description: 'Critical issues in live site',
      color: 'var(--clr-color-neutral-600)'
    }
  ];

  // Development Phases Timeline
  developmentPhases: DevelopmentPhase[] = [
    {
      phase: 'Foundation',
      period: 'May 26 - June 3',
      duration: '8 days',
      commits: 45,
      focusAreas: ['Angular setup', 'Component structure', 'Basic routing', 'CI/CD'],
      aiContribution: 70,
      humanContribution: 30,
      keyAchievements: [
        'Angular 19 scaffolding complete',
        'Component architecture defined',
        'Initial CI/CD pipeline',
        'TypeScript configuration'
      ],
      technicalChallenges: [
        'Angular 19 standalone components',
        'Clarity integration setup',
        'Pipeline configuration'
      ]
    },
    {
      phase: 'Design & Theming',
      period: 'June 4 - June 8',
      duration: '5 days',
      commits: 38,
      focusAreas: ['UI/UX design', 'Clarity integration', 'Typography', 'Responsive design'],
      aiContribution: 60,
      humanContribution: 40,
      keyAchievements: [
        'Clarity Design System integration',
        'Dark/Light theme system',
        'Metropolis font integration',
        'Responsive grid foundation'
      ],
      technicalChallenges: [
        'Theme switching mechanism',
        'Font loading optimization',
        'Clarity version conflicts'
      ]
    },
    {
      phase: 'Advanced Features',
      period: 'June 9 - June 12',
      duration: '4 days',
      commits: 72,
      focusAreas: ['Mobile navigation', 'Advanced components', 'Accessibility', 'Interactions'],
      aiContribution: 65,
      humanContribution: 35,
      keyAchievements: [
        'Mobile hamburger navigation',
        'Accessibility compliance (ARIA)',
        'Advanced component features',
        'Theme toggle implementation'
      ],
      technicalChallenges: [
        'Complex mobile navigation',
        'Accessibility standards',
        'Cross-device compatibility'
      ]
    },
    {
      phase: 'Content & Polish',
      period: 'June 13 - June 17',
      duration: '5 days',
      commits: 115,
      focusAreas: ['Content development', 'Performance optimization', 'Quality assurance', 'Documentation'],
      aiContribution: 50,
      humanContribution: 50,
      keyAchievements: [
        'About Project section',
        'Comprehensive CV content',
        'Performance optimizations',
        'Technical debt resolution'
      ],
      technicalChallenges: [
        'Bundle size optimization',
        'Content management',
        'Performance tuning'
      ]
    },
    {
      phase: 'Production Ready',
      period: 'June 16 - June 19',
      duration: '4 days',
      commits: 54,
      focusAreas: ['SEO optimization', 'Deployment', 'Final polish', 'Quality gates'],
      aiContribution: 40,
      humanContribution: 60,
      keyAchievements: [
        'SEO optimization complete',
        'Production deployment',
        'Print functionality',
        'Final content polish'
      ],
      technicalChallenges: [
        'SEO implementation',
        'Production configuration',
        'Cross-browser testing'
      ]
    }
  ];

  // Technical Debt Analysis
  techDebtMetrics: TechDebtMetric[] = [
    {
      category: 'Mixed Clarity Versions',
      aiGenerated: 1,
      humanIntroduced: 0,
      collaborative: 0,
      resolved: 0,
      color: 'var(--clr-color-danger-400)'
    },
    {
      category: 'Large CSS Files',
      aiGenerated: 1,
      humanIntroduced: 0,
      collaborative: 0,
      resolved: 1,
      color: 'var(--clr-color-warning-400)'
    },
    {
      category: 'Unused Code',
      aiGenerated: 1,
      humanIntroduced: 0,
      collaborative: 0,
      resolved: 0,
      color: 'var(--clr-color-action-400)'
    },
    {
      category: 'Console Logging',
      aiGenerated: 1,
      humanIntroduced: 0,
      collaborative: 0,
      resolved: 1,
      color: 'var(--clr-color-success-400)'
    },
    {
      category: 'Theme Implementation',
      aiGenerated: 0,
      humanIntroduced: 1,
      collaborative: 0,
      resolved: 0,
      color: 'var(--clr-color-primary-400)'
    },
    {
      category: 'Bundle Optimization',
      aiGenerated: 0,
      humanIntroduced: 0,
      collaborative: 1,
      resolved: 0,
      color: 'var(--clr-color-neutral-400)'
    }
  ];

  // Collaboration Insights
  collaborationInsights: CollaborationInsight[] = [
    {
      area: 'Code Generation',
      humanStrengths: ['Requirements definition', 'Code review', 'Quality assurance'],
      aiStrengths: ['Rapid prototyping', 'Pattern implementation', 'Boilerplate generation'],
      synergy: 'AI speed + Human quality = Clean, efficient code',
      efficiency: 85
    },
    {
      area: 'Problem Solving',
      humanStrengths: ['Root cause analysis', 'Creative solutions', 'Context understanding'],
      aiStrengths: ['Pattern recognition', 'Documentation search', 'Alternative approaches'],
      synergy: 'Human insight + AI knowledge = Comprehensive solutions',
      efficiency: 78
    },
    {
      area: 'Architecture',
      humanStrengths: ['Strategic decisions', 'Business requirements', 'Long-term vision'],
      aiStrengths: ['Best practices', 'Pattern suggestions', 'Implementation details'],
      synergy: 'Human vision + AI expertise = Robust architecture',
      efficiency: 92
    },
    {
      area: 'Documentation',
      humanStrengths: ['Context setting', 'User perspective', 'Business value'],
      aiStrengths: ['Structure creation', 'Technical details', 'Consistency'],
      synergy: 'Human narrative + AI organization = Comprehensive docs',
      efficiency: 88
    }
  ];

  // Time Allocation Breakdown
  timeAllocation: TimeAllocation[] = [
    {
      activity: 'Code Generation',
      aiHours: 32,
      humanHours: 8,
      percentage: 25,
      color: 'var(--clr-color-primary-500)'
    },
    {
      activity: 'Code Review & Testing',
      aiHours: 8,
      humanHours: 24,
      percentage: 20,
      color: 'var(--clr-color-success-500)'
    },
    {
      activity: 'Problem Solving',
      aiHours: 16,
      humanHours: 12,
      percentage: 17.5,
      color: 'var(--clr-color-warning-500)'
    },
    {
      activity: 'Content Creation',
      aiHours: 12,
      humanHours: 16,
      percentage: 17.5,
      color: 'var(--clr-color-action-500)'
    },
    {
      activity: 'Refactoring',
      aiHours: 12,
      humanHours: 12,
      percentage: 15,
      color: 'var(--clr-color-danger-500)'
    },
    {
      activity: 'Strategic Planning',
      aiHours: 0,
      humanHours: 8,
      percentage: 5,
      color: 'var(--clr-color-neutral-500)'
    }
  ];

  // Computed properties for charts
  get totalTechDebtIssues(): number {
    return this.techDebtMetrics.reduce((sum, metric) => 
      sum + metric.aiGenerated + metric.humanIntroduced + metric.collaborative, 0);
  }

  get resolvedTechDebtIssues(): number {
    return this.techDebtMetrics.reduce((sum, metric) => sum + metric.resolved, 0);
  }

  get totalCommits(): number {
    return this.developmentPhases.reduce((sum, phase) => sum + phase.commits, 0);
  }

  get averageEfficiency(): number {
    return Math.round(
      this.collaborationInsights.reduce((sum, insight) => sum + insight.efficiency, 0) / 
      this.collaborationInsights.length
    );
  }  ngOnInit(): void {
    // Register icons needed for this component
    ClarityIcons.addIcons(
      calendarIcon,
      codeIcon,
      clockIcon,
      applicationIcon,
      boltIcon,
      successStandardIcon,
      barChartIcon,
      warningStandardIcon,
      userIcon,
      computerIcon,
      accessibility1Icon,
      lightbulbIcon,
      targetIcon,
      checkCircleIcon
    );
  }

  ngAfterViewInit(): void {
    // Initialize any charts or animations after view is ready
    this.initializeChartAnimations();
  }

  private initializeChartAnimations(): void {
    // Add progressive loading animations for charts
    setTimeout(() => {
      const progressBars = document.querySelectorAll('.progress-bar');
      progressBars.forEach((bar, index) => {
        setTimeout(() => {
          bar.classList.add('animate');
        }, index * 200);
      });
    }, 500);
  }

  // Utility methods for templates
  getPhaseColor(index: number): string {
    const colors = [
      'var(--clr-color-primary-600)',
      'var(--clr-color-success-600)',
      'var(--clr-color-warning-600)',
      'var(--clr-color-action-600)',
      'var(--clr-color-danger-600)'
    ];
    return colors[index % colors.length];
  }

  getContributionColor(isAI: boolean): string {
    return isAI ? 'var(--clr-color-action-600)' : 'var(--clr-color-primary-600)';
  }

  formatPercentage(value: number): string {
    return `${value}%`;
  }
}
