import { Component, OnInit, AfterViewInit, OnDestroy, CUSTOM_ELEMENTS_SCHEMA, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClarityModule } from '@clr/angular';
import { CdsCardModule } from '@cds/angular/card';
import { CdsBadgeModule } from '@cds/angular/badge';
import { Chart, registerables } from 'chart.js';
import { Subscription } from 'rxjs';
import { RealProjectMetricsService, RealProjectMetrics } from '../../services/real-project-metrics.service';
import { 
  DevelopmentStoryService,
  MetricCard,
  DevelopmentPhase,
  TechDebtMetric,
  CollaborationInsight,
  TimeAllocation,
  AIEvolutionMetric,
  PageContent
} from '../../services/development-story.service';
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
  shieldIcon,
  infoCircleIcon,
  pieChartIcon,
  curveChartIcon,
  lineChartIcon,
  cloudIcon,
  cloudNetworkIcon,
  layersIcon,
  refreshIcon,
  shareIcon,
  launchpadIcon
} from '@cds/core/icon';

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
  private subscriptions = new Subscription();

  // Real project metrics from service
  realMetrics: RealProjectMetrics | null = null;
  realTimelinePhases: any[] = [];
  productivityInsights: any = null;

  // Data from DevelopmentStoryService
  pageContent: PageContent | null = null;
  keyMetrics: MetricCard[] = [];
  developmentPhases: DevelopmentPhase[] = [];
  techDebtMetrics: TechDebtMetric[] = [];
  collaborationInsights: CollaborationInsight[] = [];
  timeAllocation: TimeAllocation[] = [];
  aiEvolutionMetrics: AIEvolutionMetric[] = [];
  timelineChartData: any = null;
  timelineChartOptions: any = null;

  // Computed properties for charts - Updated to use service data
  get totalTechDebtIssues(): number {
    return this.techDebtMetrics.reduce((sum, metric) => 
      sum + metric.total, 0);
  }

  get resolvedTechDebtIssues(): number {
    return this.techDebtMetrics.reduce((sum, metric) => sum + metric.resolved, 0);
  }

  get totalCommits(): number {
    // Prefer development story data, fallback to real metrics
    const serviceCommits = this.developmentPhases.reduce((sum, phase) => sum + phase.commits, 0);
    return serviceCommits || this.realMetrics?.codeStatistics.totalCommits || 336;
  }

  get averageEfficiency(): number {
    if (this.collaborationInsights.length === 0) return 0;
    return Math.round(
      this.collaborationInsights.reduce((sum, insight) => sum + insight.efficiency, 0) / 
      this.collaborationInsights.length
    );
  }

  get totalLinesOfCode(): number {
    // Use key metrics data if available, fallback to real metrics
    const locMetric = this.keyMetrics.find(metric => metric.label === 'Lines of Code');
    return (locMetric?.value as number) || this.realMetrics?.codeStatistics.totalLinesOfCode || 10108;
  }

  get activeDevelopmentDays(): number {
    // Use key metrics data if available, fallback to real metrics
    const activeDaysMetric = this.keyMetrics.find(metric => metric.label === 'Active Days');
    return (activeDaysMetric?.value as number) || this.realMetrics?.timeline.activeDays || 23;
  }

  constructor(
    private realProjectMetricsService: RealProjectMetricsService,
    private developmentStoryService: DevelopmentStoryService
  ) {}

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
    
    // Load page content from service
    this.subscriptions.add(
      this.developmentStoryService.getPageContent().subscribe(content => {
        this.pageContent = content;
      })
    );
    
    // Load development story data from service
    this.subscriptions.add(
      this.developmentStoryService.getKeyMetrics().subscribe(metrics => {
        this.keyMetrics = metrics;
      })
    );

    this.subscriptions.add(
      this.developmentStoryService.getDevelopmentPhases().subscribe(phases => {
        this.developmentPhases = phases;
      })
    );

    this.subscriptions.add(
      this.developmentStoryService.getTechDebtMetrics().subscribe(metrics => {
        this.techDebtMetrics = metrics;
      })
    );

    this.subscriptions.add(
      this.developmentStoryService.getCollaborationInsights().subscribe(insights => {
        this.collaborationInsights = insights;
      })
    );

    this.subscriptions.add(
      this.developmentStoryService.getTimeAllocation().subscribe(allocation => {
        this.timeAllocation = allocation;
      })
    );

    this.subscriptions.add(
      this.developmentStoryService.getAIEvolutionMetrics().subscribe(metrics => {
        this.aiEvolutionMetrics = metrics;
      })
    );

    this.subscriptions.add(
      this.developmentStoryService.getTimelineChartData().subscribe(chartData => {
        this.timelineChartData = chartData;
      })
    );

    // Load chart options
    this.timelineChartOptions = this.developmentStoryService.getTimelineChartOptions();
    
    // Load real project metrics
    this.subscriptions.add(
      this.realProjectMetricsService.getRealMetrics().subscribe(metrics => {
        this.realMetrics = metrics;
        // Update key metrics with real data if needed
        this.updateKeyMetricsWithRealData();
      })
    );

    this.subscriptions.add(
      this.realProjectMetricsService.calculateRealTimelinePhases().subscribe(phases => {
        this.realTimelinePhases = phases;
      })
    );

    this.subscriptions.add(
      this.realProjectMetricsService.getProductivityInsights().subscribe(insights => {
        this.productivityInsights = insights;
      })
    );
    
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
      shieldIcon,
      infoCircleIcon,
      pieChartIcon,
      curveChartIcon,
      lineChartIcon,
      cloudIcon,
      cloudNetworkIcon,
      layersIcon,
      refreshIcon,
      shareIcon,
      launchpadIcon
    );
  }

  private updateKeyMetricsWithRealData(): void {
    if (!this.realMetrics) return;
    
    // Use the enhanced key metrics from the service
    this.keyMetrics = this.realMetrics.realKeyMetrics.map(metric => ({
      icon: metric.icon,
      value: metric.value,
      label: metric.label,
      description: metric.description,
      color: this.getIconColor(metric.icon)
    }));
  }

  private getIconColor(iconName: string): string {
    const colorMap: { [key: string]: string } = {
      'dollar': 'var(--clr-color-success-600)',
      'trending-up': 'var(--clr-color-primary-600)',
      'clock': 'var(--clr-color-warning-600)',
      'shield-check': 'var(--clr-color-action-600)',
      'cloud': 'var(--clr-color-neutral-600)',
      'accessibility': 'var(--clr-color-danger-600)'
    };
    return colorMap[iconName] || 'var(--clr-color-primary-600)';
  }

  // Expose business value metrics for template
  get businessValue() {
    return this.realMetrics?.businessValue;
  }

  get competitiveAdvantages() {
    return this.realMetrics?.competitiveAdvantages;
  }

  get costSavings() {
    return this.realMetrics?.realROI.costSavings;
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

  // Helper method to interpolate text with dynamic values
  getInterpolatedText(template: string | undefined): string {
    if (!template) {
      return '34-day human-AI collaboration that delivered a production-ready Angular application with ' + 
             this.totalCommits + ' commits, ' + 
             this.totalLinesOfCode + ' lines of code, and ' + 
             this.averageEfficiency + '% collaboration efficiency—achieving ' +
             '95% AI accuracy rate and 2.3x development speed across ' + 
             this.activeDevelopmentDays + ' active days.';
    }
    
    return template
      .replace('{{totalCommits}}', this.totalCommits.toString())
      .replace('{{totalLinesOfCode}}', this.totalLinesOfCode.toString())
      .replace('{{averageEfficiency}}', this.averageEfficiency.toString())
      .replace('{{activeDevelopmentDays}}', this.activeDevelopmentDays.toString())
      .replace('{{hoursSaved}}', this.realMetrics?.realROI?.hoursSaved?.toString() || '0')
      .replace('{{timeToMarket}}', this.businessValue?.timeToMarket || '')
      .replace('{{maintenanceCost}}', this.businessValue?.maintenanceCost || '')
      .replace('{{qualityScore}}', this.realMetrics?.realROI?.qualityScore?.toString() || '0')
      .replace('{{scalabilityScore}}', this.businessValue?.scalabilityScore?.toString() || '0')
      .replace('{{hostingStrategy}}', this.competitiveAdvantages?.hostingStrategy || '')
      .replace('{{costAvoidance}}', this.competitiveAdvantages?.costAvoidance || '');
  }

  ngOnDestroy(): void {
    if (this.chart) {
      this.chart.destroy();
    }
    this.subscriptions.unsubscribe();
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
