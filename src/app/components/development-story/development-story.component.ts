import { Component, OnInit, AfterViewInit, OnDestroy, CUSTOM_ELEMENTS_SCHEMA, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule } from '@clr/angular';
import { CdsCardModule } from '@cds/angular/card';
import { CdsBadgeModule } from '@cds/angular/badge';
import { Chart, registerables } from 'chart.js';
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

  // Key Metrics for Hero Section
  keyMetrics: MetricCard[] = [
    {
      icon: 'dollar',
      value: 30,
      label: 'Cost Reduction',
      description: 'Compared to traditional development',
      color: 'var(--clr-color-success-600)'
    },
    {
      icon: 'clock',
      value: 3,
      label: 'Weeks to Market',
      description: 'From concept to production',
      color: 'var(--clr-color-primary-600)'
    },
    {
      icon: 'success-standard',
      value: 0,
      label: 'Production Issues',
      description: 'Post-launch defects',
      color: 'var(--clr-color-neutral-600)'
    },
    {
      icon: 'accessibility-1',
      value: 100,
      label: 'Accessibility',
      description: 'WCAG 2.1 AA compliant',
      color: 'var(--clr-color-action-600)'
    },
    {
      icon: 'bolt',
      value: 95,
      label: 'Deployment Success',
      description: 'CI/CD pipeline reliability',
      color: 'var(--clr-color-warning-600)'
    },
    {
      icon: 'bar-chart',
      value: 324,
      label: 'Total Commits',
      description: 'Development activity tracked',
      color: 'var(--clr-color-danger-600)'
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
  }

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
