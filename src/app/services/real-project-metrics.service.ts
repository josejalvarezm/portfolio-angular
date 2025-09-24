import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';

export interface RealProjectMetrics {
  timeline: {
    startDate: string;
    latestUpdate: string;
    totalDays: number;
    activeDays: number;
  };
  codeStatistics: {
    totalCommits: number;
    totalFiles: number;
    typescriptFiles: number;
    typescriptLines: number;
    htmlFiles: number;
    htmlLines: number;
    cssFiles: number;
    cssLines: number;
    totalLinesOfCode: number;
  };
  architecture: {
    components: number;
    services: number;
    dependencies: number;
    devDependencies: number;
  };
  developmentActivity: {
    averageCommitsPerDay: number;
    peakDay: {
      date: string;
      commits: number;
    };
    mostProductivePeriod: {
      period: string;
      commits: number;
    };
    commitsByDay: {
      date: string;
      commits: number;
    }[];
  };
  realKeyMetrics: {
    icon: string;
    value: string;
    label: string;
    description: string;
  }[];
  realROI: {
    estimatedSoloHours: number;
    actualCollaborativeHours: number;
    hoursSaved: number;
    productivityMultiplier: number;
    qualityScore: number;
    costSavings: {
      hourlyRate: number;
      totalSaved: number;
      percentageSaved: number;
    };
  };
  businessValue: {
    timeToMarket: string;
    maintenanceCost: string;
    technicalDebtRatio: number;
    scalabilityScore: number;
    zeroInfrastructureCost: boolean;
  };
  competitiveAdvantages: {
    deploymentCost: number;
    hostingStrategy: string;
    monthlyOperationalCost: number;
    traditionalAlternativeCost: number;
    costAvoidance: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class RealProjectMetricsService {
  private dataUrl = 'assets/data/development-story-content.json';

  constructor(private http: HttpClient) { }

  getRealMetrics(): Observable<RealProjectMetrics> {
    return this.http.get<{ realProjectMetrics: RealProjectMetrics }>(this.dataUrl).pipe(
      map(data => data.realProjectMetrics)
    );
  }

  calculateRealTimelinePhases(): Observable<unknown> {
    return this.http.get<{ realTimelinePhases: unknown }>(this.dataUrl).pipe(
      map(data => data.realTimelinePhases)
    );
  }

  getProductivityInsights(): Observable<unknown> {
    return this.http.get<{ productivityInsights: unknown }>(this.dataUrl).pipe(
      map(data => data.productivityInsights)
    );
  }
}
