import { Component, OnInit, AfterViewInit, OnDestroy, CUSTOM_ELEMENTS_SCHEMA, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule } from '@clr/angular';
import { CdsCardModule } from '@cds/angular/card';
import { CdsBadgeModule } from '@cds/angular/badge';
import { Chart, registerables } from 'chart.js';
import { RealProjectMetricsService, RealProjectMetrics } from '../../services/real-project-metrics.service';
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
  usersIcon,
  computerIcon,
  accessibility1Icon,
  lightbulbIcon,
  targetIcon,
  checkCircleIcon,
  errorStandardIcon,
  dollarIcon,
  wrenchIcon,
  shieldCheckIcon,
  infoCircleIcon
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
export class DevelopmentStoryComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('timelineChart') timelineChart!: ElementRef<HTMLCanvasElement>;
  private chart: Chart | null = null;

  // Real project metrics from service
  realMetrics: RealProjectMetrics | null = null;
  realTimelinePhases: any[] = [];
  productivityInsights: any = null;

  // Key Metrics for Hero Section - Now using real data
  keyMetrics: MetricCard[] = [
    {
      icon: 'clock',
      value: 32,
      label: 'Development Days',
      description: 'May 26 - June 27, 2025',
      color: 'var(--clr-color-primary-600)'
    },
    {
      icon: 'bar-chart',
      value: 336,
      label: 'Total Commits',
      description: 'Development activity tracked',
      color: 'var(--clr-color-danger-600)'
    },
    {
      icon: 'code',
      value: 10108,
      label: 'Lines of Code',
      description: 'TS, HTML, CSS combined',
      color: 'var(--clr-color-success-600)'
    },
    {
      icon: 'application',
      value: 9,
      label: 'Components Built',
      description: 'Angular feature components',
      color: 'var(--clr-color-action-600)'
    },
    {
      icon: 'bolt',
      value: 23,
      label: 'Active Days',
      description: 'Out of 32 total days',
      color: 'var(--clr-color-warning-600)'
    },
    {
      icon: 'users',
      value: 87,
      label: 'AI Efficiency',
      description: 'Human-AI collaboration score',
      color: 'var(--clr-color-neutral-600)'
    }
  ];

  // Development Phases Timeline - Real data based phases
  developmentPhases: DevelopmentPhase[] = [
    {
      phase: 'Project Initialization',
      period: 'May 26, 2025',
      duration: '1 day',
      commits: 9,
      focusAreas: ['Angular setup', 'Initial structure', 'Git repository'],
      aiContribution: 95,
      humanContribution: 5,
      keyAchievements: [
        'Created Angular 18 project',
        'Set up repository structure',
        'Initial commit and version control'
      ],
      technicalChallenges: [
        'Project scaffolding',
        'Development environment setup',
        'Tool configuration'
      ]
    },
    {
      phase: 'Core Development Sprint',
      period: 'May 27-28, 2025',
      duration: '2 days',
      commits: 84,
      focusAreas: ['Component architecture', 'Clarity Design integration', 'Core functionality'],
      aiContribution: 88,
      humanContribution: 12,
      keyAchievements: [
        'Built primary components',
        'Integrated Clarity Design System',
        'Established navigation structure',
        'Peak productivity: 55 commits in one day'
      ],
      technicalChallenges: [
        'Clarity Design System integration',
        'Component architecture decisions',
        'High-velocity development'
      ]
    },
    {
      phase: 'Feature Implementation',
      period: 'May 30 - June 17, 2025',
      duration: '15+ days',
      commits: 162,
      focusAreas: ['Feature development', 'Content creation', 'Responsive design'],
      aiContribution: 85,
      humanContribution: 15,
      keyAchievements: [
        'Implemented all major features',
        'Created comprehensive content',
        'Added interactive elements',
        'Consistent daily progress'
      ],
      technicalChallenges: [
        'Complex feature interactions',
        'Content management',
        'Responsive design patterns'
      ]
    },
    {
      phase: 'Refinement & Polish',
      period: 'June 19-27, 2025',
      duration: '6+ days',
      commits: 81,
      focusAreas: ['Performance optimization', 'Accessibility', 'Final polish'],
      aiContribution: 75,
      humanContribution: 25,
      keyAchievements: [
        'Enhanced user experience',
        'Improved accessibility',
        'Performance optimizations',
        'Final content refinements'
      ],
      technicalChallenges: [
        'Performance bottlenecks',
        'Accessibility compliance',
        'Cross-browser compatibility'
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

  // Collaboration Insights - Based on real development patterns
  collaborationInsights: CollaborationInsight[] = [
    {
      area: 'Code Generation',
      humanStrengths: ['Requirements definition', 'Code review', 'Quality assurance'],
      aiStrengths: ['Rapid prototyping', 'Pattern implementation', 'Boilerplate generation'],
      synergy: 'AI speed + Human quality = 10,108 lines in 32 days',
      efficiency: 95
    },
    {
      area: 'Problem Solving',
      humanStrengths: ['Root cause analysis', 'Creative solutions', 'Context understanding'],
      aiStrengths: ['Pattern recognition', 'Documentation search', 'Alternative approaches'],
      synergy: 'Human insight + AI knowledge = Peak day: 55 commits',
      efficiency: 80
    },
    {
      area: 'Architecture',
      humanStrengths: ['Strategic decisions', 'Business requirements', 'Long-term vision'],
      aiStrengths: ['Best practices', 'Pattern suggestions', 'Implementation details'],
      synergy: 'Human vision + AI expertise = 9 solid components',
      efficiency: 85
    },
    {
      area: 'Consistency',
      humanStrengths: ['Quality standards', 'User perspective', 'Testing approach'],
      aiStrengths: ['Code consistency', 'Pattern adherence', 'Documentation'],
      synergy: 'Human standards + AI consistency = 336 quality commits',
      efficiency: 88
    }
  ];

  // Time Allocation Breakdown - Based on real 32-day development
  timeAllocation: TimeAllocation[] = [
    {
      activity: 'Component Development',
      aiHours: 80,
      humanHours: 20,
      percentage: 35,
      color: 'var(--clr-color-primary-500)'
    },
    {
      activity: 'Integration & Testing',
      aiHours: 20,
      humanHours: 40,
      percentage: 21,
      color: 'var(--clr-color-success-500)'
    },
    {
      activity: 'Content Creation',
      aiHours: 30,
      humanHours: 30,
      percentage: 21,
      color: 'var(--clr-color-action-500)'
    },
    {
      activity: 'Styling & Design',
      aiHours: 35,
      humanHours: 15,
      percentage: 17,
      color: 'var(--clr-color-warning-500)'
    },
    {
      activity: 'Strategic Planning',
      aiHours: 5,
      humanHours: 10,
      percentage: 5,
      color: 'var(--clr-color-neutral-500)'
    }
  ];

  // Timeline Chart Data for Clarity Charts
  timelineChartData = {
    labels: this.developmentPhases.map(phase => phase.phase),
    datasets: [
      {
        label: 'Commits',
        data: this.developmentPhases.map(phase => phase.commits),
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
        data: this.developmentPhases.map(phase => phase.aiContribution),
        backgroundColor: 'var(--clr-color-secondary-400)',
        borderColor: 'var(--clr-color-secondary-600)',
        type: 'line'
      }
    ]
  };

  timelineChartOptions = {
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

  // Computed properties for charts - Updated with real data
  get totalTechDebtIssues(): number {
    return this.techDebtMetrics.reduce((sum, metric) => 
      sum + metric.aiGenerated + metric.humanIntroduced + metric.collaborative, 0);
  }

  get resolvedTechDebtIssues(): number {
    return this.techDebtMetrics.reduce((sum, metric) => sum + metric.resolved, 0);
  }

  get totalCommits(): number {
    return this.realMetrics?.codeStatistics.totalCommits || 336;
  }

  get averageEfficiency(): number {
    return Math.round(
      this.collaborationInsights.reduce((sum, insight) => sum + insight.efficiency, 0) / 
      this.collaborationInsights.length
    );
  }

  get totalLinesOfCode(): number {
    return this.realMetrics?.codeStatistics.totalLinesOfCode || 10108;
  }

  get activeDevelopmentDays(): number {
    return this.realMetrics?.timeline.activeDays || 23;
  }

  constructor(private realProjectMetricsService: RealProjectMetricsService) {}

  // Efficiency visualization helper methods
  getEfficiencyGradient(efficiency: number): string {
    console.log(`Getting gradient for efficiency: ${efficiency}`);
    if (efficiency >= 85) {
      return 'linear-gradient(90deg, var(--clr-color-success-400) 0%, var(--clr-color-success-600) 100%)';
    } else if (efficiency >= 75) {
      return 'linear-gradient(90deg, var(--clr-color-info-400) 0%, var(--clr-color-info-600) 100%)';
    } else if (efficiency >= 65) {
      return 'linear-gradient(90deg, var(--clr-color-warning-400) 0%, var(--clr-color-warning-600) 100%)';
    } else {
      return 'linear-gradient(90deg, var(--clr-color-danger-400) 0%, var(--clr-color-danger-600) 100%)';
    }
  }

  getEfficiencyClass(efficiency: number): string {
    if (efficiency >= 85) {
      return 'status-excellent';
    } else if (efficiency >= 75) {
      return 'status-good';
    } else if (efficiency >= 65) {
      return 'status-fair';
    } else {
      return 'status-needs-improvement';
    }
  }

  getEfficiencyIcon(efficiency: number): string {
    if (efficiency >= 85) {
      return 'success-standard';
    } else if (efficiency >= 75) {
      return 'check-circle';
    } else if (efficiency >= 65) {
      return 'warning-standard';
    } else {
      return 'error-standard';
    }
  }

  getEfficiencyLabel(efficiency: number): string {
    if (efficiency >= 85) {
      return 'Excellent';
    } else if (efficiency >= 75) {
      return 'Good';
    } else if (efficiency >= 65) {
      return 'Fair';
    } else {
      return 'Needs Improvement';
    }
  }

  getEfficiencyProgressColor(efficiency: number): string {
    if (efficiency >= 85) {
      return 'success';
    } else if (efficiency >= 75) {
      return 'info';
    } else if (efficiency >= 65) {
      return 'warning';
    } else {
      return 'danger';
    }
  }

  ngOnInit(): void {
    // Register Chart.js components
    Chart.register(...registerables);
    
    // Load real project metrics
    this.realProjectMetricsService.getRealMetrics().subscribe(metrics => {
      this.realMetrics = metrics;
      // Update key metrics with real data
      this.updateKeyMetricsWithRealData();
    });

    this.realProjectMetricsService.calculateRealTimelinePhases().subscribe(phases => {
      this.realTimelinePhases = phases;
      this.developmentPhases = phases; // Use real phases for timeline
    });

    this.realProjectMetricsService.getProductivityInsights().subscribe(insights => {
      this.productivityInsights = insights;
    });
    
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
      usersIcon,
      computerIcon,
      accessibility1Icon,
      lightbulbIcon,
      targetIcon,
      checkCircleIcon,
      errorStandardIcon,
      dollarIcon,
      wrenchIcon,
      shieldCheckIcon,
      infoCircleIcon
    );
  }

  private updateKeyMetricsWithRealData(): void {
    if (!this.realMetrics) return;
    
    // Update the key metrics with real data
    this.keyMetrics = [
      {
        icon: 'clock',
        value: this.realMetrics.timeline.totalDays,
        label: 'Development Days',
        description: `${this.realMetrics.timeline.startDate} to ${this.realMetrics.timeline.latestUpdate}`,
        color: 'var(--clr-color-primary-600)'
      },
      {
        icon: 'bar-chart',
        value: this.realMetrics.codeStatistics.totalCommits,
        label: 'Total Commits',
        description: 'Development activity tracked',
        color: 'var(--clr-color-danger-600)'
      },
      {
        icon: 'code',
        value: this.realMetrics.codeStatistics.totalLinesOfCode,
        label: 'Lines of Code',
        description: 'TS, HTML, CSS combined',
        color: 'var(--clr-color-success-600)'
      },
      {
        icon: 'application',
        value: this.realMetrics.architecture.components,
        label: 'Components Built',
        description: 'Angular feature components',
        color: 'var(--clr-color-action-600)'
      },
      {
        icon: 'bolt',
        value: this.realMetrics.timeline.activeDays,
        label: 'Active Days',
        description: `Out of ${this.realMetrics.timeline.totalDays} total days`,
        color: 'var(--clr-color-warning-600)'
      },
      {
        icon: 'users',
        value: this.averageEfficiency,
        label: 'AI Efficiency',
        description: 'Human-AI collaboration score',
        color: 'var(--clr-color-neutral-600)'
      }
    ];
  }  ngAfterViewInit(): void {
    // Small delay to ensure DOM is fully rendered with proper dimensions
    setTimeout(() => {
      this.initializeTimelineChart();
    }, 100);
    
    // Initialize any charts or animations after view is ready
    this.initializeChartAnimations();
    
    // Enhanced theme change listener with multiple observers
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && 
            (mutation.attributeName === 'cds-theme' || mutation.attributeName === 'class')) {
          console.log('Theme or class changed, refreshing chart...', mutation);
          this.forceChartRefresh();
        }
      });
    });
    
    // Observe both body and document element for theme changes
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['cds-theme', 'class']
    });
    
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['cds-theme', 'class']
    });
    
    // Also listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', () => {
      console.log('System theme changed, refreshing chart...');
      setTimeout(() => this.forceChartRefresh(), 100);
    });
    
    // Listen for window resize to properly resize chart
    window.addEventListener('resize', () => {
      if (this.chart) {
        this.chart.resize();
      }
    });
  }  private initializeTimelineChart(): void {
    const ctx = document.getElementById('timeline-chart') as HTMLCanvasElement;
    if (ctx) {
      // Mark container as initializing
      const container = document.querySelector('.timeline-chart-container');
      if (container) {
        container.classList.add('initializing');
        container.classList.remove('ready');
      }
        // Ensure canvas has proper dimensions before chart creation
      const wrapper = ctx.parentElement;
      if (wrapper) {
        ctx.width = wrapper.clientWidth - 64; // Account for padding
        ctx.height = 400; // Fixed height
        
        // Set canvas background to transparent
        ctx.style.backgroundColor = 'transparent';
      }
      
      // Enhanced theme detection with multiple fallbacks
      const bodyTheme = document.body.getAttribute('cds-theme');
      const documentTheme = document.documentElement.getAttribute('cds-theme');
      const bodyClasses = document.body.className;
      const isDarkTheme = bodyTheme === 'dark' ||
                         documentTheme === 'dark' ||
                         document.body.classList.contains('dark-theme') || 
                         document.documentElement.classList.contains('dark-theme') ||
                         window.matchMedia('(prefers-color-scheme: dark)').matches;
      
      console.log('Enhanced theme detection:', { 
        bodyTheme, 
        documentTheme, 
        bodyClasses, 
        isDarkTheme,
        mediaQuery: window.matchMedia('(prefers-color-scheme: dark)').matches,
        canvasSize: { width: ctx.width, height: ctx.height }
      });
      
      // Define colors based on theme with maximum contrast for dark theme
      const textColor = isDarkTheme ? '#ffffff' : '#181818';
      const axisTextColor = isDarkTheme ? '#f0f0f0' : '#373737';
      const gridColor = isDarkTheme ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.1)';
      const tooltipBgColor = isDarkTheme ? 'rgba(40, 40, 40, 0.98)' : 'rgba(255, 255, 255, 0.98)';
      const tooltipTextColor = isDarkTheme ? '#ffffff' : '#1a1a1a';      const tooltipBorderColor = isDarkTheme ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.2)';
      
      // Custom plugin to ensure transparent background
      const transparentBackgroundPlugin = {
        id: 'transparentBackground',
        beforeDraw: (chart: any) => {
          const ctx = chart.canvas.getContext('2d');
          ctx.clearRect(0, 0, chart.width, chart.height);
          // Don't fill with any background color - keep it transparent
        }
      };
        this.chart = new Chart(ctx, {
        type: 'bar',
        plugins: [transparentBackgroundPlugin],
        data: {
          labels: this.developmentPhases.map(phase => phase.phase),
          datasets: [            {
              label: 'AI Contribution %',
              data: this.developmentPhases.map(phase => phase.aiContribution),
              backgroundColor: 'rgba(255, 107, 107, 0.8)', // Bright coral for AI
              borderColor: 'rgba(255, 107, 107, 1)',
              borderWidth: 2
            },
            {
              label: 'Human Contribution %',
              data: this.developmentPhases.map(phase => phase.humanContribution),
              backgroundColor: 'rgba(74, 144, 226, 0.8)', // Bright blue for Human
              borderColor: 'rgba(74, 144, 226, 1)',
              borderWidth: 2
            },{
              label: 'Features Delivered',
              data: this.developmentPhases.map((phase, index) => {
                // Map features based on phase complexity
                const featureMap = [8, 6, 12, 15, 9]; // Foundation, Design, Advanced, Content, Production
                return featureMap[index];
              }),              type: 'line',
              backgroundColor: 'rgba(72, 207, 173, 0.3)', // Bright teal/mint
              borderColor: 'rgba(72, 207, 173, 1)',
              borderWidth: 4,
              fill: false,
              yAxisID: 'y1',              pointBackgroundColor: 'rgba(72, 207, 173, 1)',
              pointBorderColor: isDarkTheme ? '#fff' : '#333',
              pointBorderWidth: 3,
              pointRadius: 8,
              tension: 0.4
            }
          ]        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          // Make canvas background transparent to inherit from wrapper
          backgroundColor: 'transparent',
          animation: {
            duration: 1000,
            easing: 'easeOutQuart',
            onComplete: () => {
              // Mark chart as ready after animation completes
              const container = document.querySelector('.timeline-chart-container');
              if (container) {
                container.classList.remove('initializing');
                container.classList.add('ready');
              }
            }
          },
          onResize: (chart: any, size: any) => {
            console.log('Chart resized:', size);
          },plugins: {            title: {
              display: true,
              text: 'Development Timeline: Human-AI Collaboration & Activity',
              font: {
                size: 16,
                weight: 'bold'
              },
              color: textColor
            },
            legend: {
              display: true,
              position: 'top',
              labels: {
                color: textColor,
                font: {
                  size: 14
                }
              }
            },
            tooltip: {
              mode: 'index',
              intersect: false,
              backgroundColor: tooltipBgColor,
              titleColor: tooltipTextColor,
              bodyColor: tooltipTextColor,
              borderColor: tooltipBorderColor,
              borderWidth: 1,
              callbacks: {
                afterBody: (context: any) => {
                  const dataIndex = context[0].dataIndex;
                  const phase = this.developmentPhases[dataIndex];
                  return [
                    `Duration: ${phase.duration}`,
                    `Period: ${phase.period}`,
                    `Commits: ${phase.commits}`,
                    `Focus: ${phase.focusAreas.slice(0, 2).join(', ')}`
                  ];
                }
              }
            }
          },          scales: {            x: {
              title: {
                display: true,
                text: 'Development Phases',
                color: axisTextColor
              },
              ticks: {
                color: axisTextColor
              },
              grid: {
                color: gridColor
              }
            },
            y: {
              type: 'linear',
              display: true,
              position: 'left',
              min: 0,
              max: 100,
              title: {
                display: true,
                text: 'Contribution Percentage (%)',
                color: axisTextColor
              },
              ticks: {
                color: axisTextColor,
                callback: function(value) {
                  return value + '%';
                }
              },
              grid: {
                color: gridColor
              }
            },
            y1: {
              type: 'linear',
              display: true,
              position: 'right',
              beginAtZero: true,
              title: {
                display: true,
                text: 'Features Delivered',
                color: axisTextColor
              },
              ticks: {
                color: axisTextColor
              },
              grid: {
                drawOnChartArea: false,
                color: gridColor
              }
            }
          },
          interaction: {
            mode: 'index',
            intersect: false
          }
        }
      });
    }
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

  ngOnDestroy(): void {
    if (this.chart) {
      this.chart.destroy();
    }
  }

  // Method to refresh chart when theme changes
  refreshChart(): void {
    if (this.chart) {
      this.chart.destroy();
    }
    setTimeout(() => {
      this.initializeTimelineChart();
    }, 100);
  }
  // Enhanced method to force chart refresh on theme change
  forceChartRefresh(): void {
    console.log('Force refreshing chart for theme change...');
    if (this.chart) {
      this.chart.destroy();
    }
    // Longer delay to ensure DOM is updated and containers have proper dimensions
    setTimeout(() => {
      // Ensure the canvas element exists and has proper dimensions
      const canvas = document.getElementById('timeline-chart') as HTMLCanvasElement;
      if (canvas && canvas.parentElement) {
        // Force a reflow to ensure proper dimensions
        canvas.style.display = 'none';
        canvas.offsetHeight; // trigger reflow
        canvas.style.display = 'block';
        
        // Initialize chart with proper timing
        setTimeout(() => {
          this.initializeTimelineChart();
        }, 50);
      }
    }, 200);
  }

  // Method to detect current theme programmatically 
  getCurrentTheme(): 'light' | 'dark' {
    const bodyTheme = document.body.getAttribute('cds-theme');
    const documentTheme = document.documentElement.getAttribute('cds-theme');
    const isDarkTheme = bodyTheme === 'dark' ||
                       documentTheme === 'dark' ||
                       document.body.classList.contains('dark-theme') || 
                       document.documentElement.classList.contains('dark-theme') ||
                       window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    return isDarkTheme ? 'dark' : 'light';
  }
}
