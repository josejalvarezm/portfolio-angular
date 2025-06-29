import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, combineLatest } from 'rxjs';
import { map, tap } from 'rxjs/operators';

/**
 * Interface for metric cards
 */
export interface MetricCard {
  icon: string;
  value: number | string;
  label: string;
  description: string;
  color: string;
}

/**
 * Interface for development phases
 */
export interface DevelopmentPhase {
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

/**
 * Interface for technical debt metrics
 */
export interface TechDebtMetric {
  category: string;
  resolved: number;
  total: number;
  color: string;
  description?: string;
}

/**
 * Interface for collaboration insights
 */
export interface CollaborationInsight {
  area: string;
  humanStrengths: string[];
  aiStrengths: string[];
  synergy: string;
  efficiency: number;
}

/**
 * Interface for time allocation
 */
export interface TimeAllocation {
  activity: string;
  percentage: number;
  color: string;
}

/**
 * Interface for AI evolution metrics
 */
export interface AIEvolutionMetric {
  category: string;
  efficiency: number;
  description: string;
}

/**
 * Interface for page content text
 */
export interface PageContent {
  hero: {
    badge: string;
    title: string;
    subtitle: string;
  };
  sections: {
    developmentPerformance: {
      title: string;
      cards: any;
    };
    businessImpact: {
      title: string;
      cards: any;
    };
    keySuccessFactors: {
      title: string;
      cards: any;
    };
    developmentTimeline: {
      title: string;
      chartTitle: string;
      chartInsights: any;
    };
    qualityAssurance: {
      title: string;
      overviewLabels: any;
      chartTitle: string;
      progressLabels: any;
    };
    collaborationInsights: {
      title: string;
      efficiencyLabels: any;
      strengthsLabels: any;
    };
    timeInvestment: {
      title: string;
      chartTitle: string;
      progressLabel: string;
    };
    aiPartnershipExcellence: {
      title: string;
      chartTitle: string;
      progressLabel: string;
    };
    collaborationQuality: {
      title: string;
      subtitle: string;
      cards: any;
      qualityInsights: any;
    };
    successMetrics: {
      title: string;
      cards: any;
    };
    keyInsights: {
      title: string;
      cards: any;
    };
  };
}

/**
 * Interface for timeline chart data
 */
export interface TimelineChartData {
  labels: string[];
  datasets: any[];
}

/**
 * Main interface for all development story content
 */
export interface DevelopmentStoryContent {
  pageContent: PageContent;
  keyMetrics: MetricCard[];
  developmentPhases: DevelopmentPhase[];
  techDebtMetrics: TechDebtMetric[];
  collaborationInsights: CollaborationInsight[];
  timeAllocation: TimeAllocation[];
  aiEvolutionMetrics: AIEvolutionMetric[];
}

/**
 * Development Story Service
 *
 * Provides all development story related data for the application including:
 * - Key development metrics and statistics
 * - Development phases and timeline data
 * - Technical debt analysis
 * - Human-AI collaboration insights
 * - Time allocation breakdowns
 * - Chart data for visualizations
 */
@Injectable({
  providedIn: 'root'
})
export class DevelopmentStoryService {
  private contentSubject = new BehaviorSubject<DevelopmentStoryContent | null>(null);
  public content$ = this.contentSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadContent();
  }

  private loadContent(): void {
    this.http.get<DevelopmentStoryContent>('/assets/data/development-story-content.json')
      .pipe(
        tap(content => console.log('Development story content loaded:', content))
      )
      .subscribe({
        next: (content) => this.contentSubject.next(content),
        error: (error) => {
          console.error('Error loading development story content:', error);
          // You could load fallback content here if needed
        }
      });
  }

  /**
   * Get all development story content
   */
  getContent(): Observable<DevelopmentStoryContent | null> {
    return this.content$;
  }

  /**
   * Get page content for text and labels
   */
  getPageContent(): Observable<PageContent | null> {
    return this.content$.pipe(
      map(content => content?.pageContent || null)
    );
  }

  /**
   * Get key metrics for the hero section
   */
  getKeyMetrics(): Observable<MetricCard[]> {
    return this.content$.pipe(
      map(content => content?.keyMetrics || [])
    );
  }

  /**
   * Get development phases timeline
   */
  getDevelopmentPhases(): Observable<DevelopmentPhase[]> {
    return this.content$.pipe(
      map(content => content?.developmentPhases || [])
    );
  }

  /**
   * Get technical debt metrics
   */
  getTechDebtMetrics(): Observable<TechDebtMetric[]> {
    return this.content$.pipe(
      map(content => content?.techDebtMetrics || [])
    );
  }

  /**
   * Get collaboration insights
   */
  getCollaborationInsights(): Observable<CollaborationInsight[]> {
    return this.content$.pipe(
      map(content => content?.collaborationInsights || [])
    );
  }

  /**
   * Get time allocation data
   */
  getTimeAllocation(): Observable<TimeAllocation[]> {
    return this.content$.pipe(
      map(content => content?.timeAllocation || [])
    );
  }

  /**
   * Get AI evolution metrics
   */
  getAIEvolutionMetrics(): Observable<AIEvolutionMetric[]> {
    return this.content$.pipe(
      map(content => content?.aiEvolutionMetrics || [])
    );
  }

  /**
   * Get timeline chart data based on development phases
   */
  getTimelineChartData(): Observable<TimelineChartData> {
    return this.content$.pipe(
      map(content => {
        if (!content?.developmentPhases) {
          return { labels: [], datasets: [] };
        }

        return {
          labels: content.developmentPhases.map(phase => phase.phase),
          datasets: [
            {
              label: 'Commits',
              data: content.developmentPhases.map(phase => phase.commits),
              backgroundColor: [
                'var(--clr-color-primary-500)',
                'var(--clr-color-success-500)', 
                'var(--clr-color-warning-500)',
                'var(--clr-color-action-500)',
                'var(--clr-color-danger-500)'
              ]
            },
            {
              label: 'AI Contribution %',
              data: content.developmentPhases.map(phase => phase.aiContribution),
              backgroundColor: 'var(--clr-color-secondary-400)',
              borderColor: 'var(--clr-color-secondary-600)',
              type: 'line'
            }
          ]
        };
      })
    );
  }

  /**
   * Get chart options for timeline visualization
   */
  getTimelineChartOptions(): any {
    return {
      responsive: true,
      plugins: {
        title: {
          display: true,
          text: 'Development Timeline: Commits & AI Collaboration'
        },
        legend: {
          display: true,
          position: 'top' as const
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'Commits'
          }
        },
        y1: {
          type: 'linear' as const,
          display: true,
          position: 'right' as const,
          max: 100,
          title: {
            display: true,
            text: 'AI Contribution %'
          },
          grid: {
            drawOnChartArea: false,
          },
        }
      }
    };
  }

  /**
   * Calculate total tech debt issues
   */
  getTotalTechDebtIssues(): Observable<number> {
    return this.content$.pipe(
      map(content => {
        if (!content?.techDebtMetrics) return 0;
        return content.techDebtMetrics.reduce((sum, metric) => 
          sum + metric.total, 0);
      })
    );
  }

  /**
   * Calculate resolved tech debt issues
   */
  getResolvedTechDebtIssues(): Observable<number> {
    return this.content$.pipe(
      map(content => {
        if (!content?.techDebtMetrics) return 0;
        return content.techDebtMetrics.reduce((sum, metric) => sum + metric.resolved, 0);
      })
    );
  }

  /**
   * Calculate total commits from development phases
   */
  getTotalCommitsFromPhases(): Observable<number> {
    return this.content$.pipe(
      map(content => {
        if (!content?.developmentPhases) return 0;
        return content.developmentPhases.reduce((sum, phase) => sum + phase.commits, 0);
      })
    );
  }

  /**
   * Calculate average efficiency from collaboration insights
   */
  getAverageEfficiency(): Observable<number> {
    return this.content$.pipe(
      map(content => {
        if (!content?.collaborationInsights || content.collaborationInsights.length === 0) return 0;
        const total = content.collaborationInsights.reduce((sum, insight) => sum + insight.efficiency, 0);
        return Math.round(total / content.collaborationInsights.length);
      })
    );
  }

  /**
   * Get efficiency gradient color based on efficiency percentage
   */
  getEfficiencyGradient(efficiency: number): string {
    if (efficiency >= 90) return 'linear-gradient(135deg, var(--clr-color-success-400), var(--clr-color-success-600))';
    if (efficiency >= 80) return 'linear-gradient(135deg, var(--clr-color-primary-400), var(--clr-color-primary-600))';
    if (efficiency >= 70) return 'linear-gradient(135deg, var(--clr-color-warning-400), var(--clr-color-warning-600))';
    return 'linear-gradient(135deg, var(--clr-color-danger-400), var(--clr-color-danger-600))';
  }

  /**
   * Get phases by specific criteria
   */
  getPhasesByCommitRange(minCommits: number, maxCommits: number): Observable<DevelopmentPhase[]> {
    return this.content$.pipe(
      map(content => {
        if (!content?.developmentPhases) return [];
        return content.developmentPhases.filter(phase => 
          phase.commits >= minCommits && phase.commits <= maxCommits
        );
      })
    );
  }

  /**
   * Get time allocation by activity type
   */
  getTimeAllocationByActivity(activity: string): Observable<TimeAllocation | undefined> {
    return this.content$.pipe(
      map(content => {
        if (!content?.timeAllocation) return undefined;
        return content.timeAllocation.find(allocation => 
          allocation.activity.toLowerCase().includes(activity.toLowerCase())
        );
      })
    );
  }
}
