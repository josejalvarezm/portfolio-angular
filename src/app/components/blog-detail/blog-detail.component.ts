import { Component, OnInit, OnDestroy, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ClarityModule } from '@clr/angular';
import { MarkdownModule } from 'ngx-markdown';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import mermaid from 'mermaid';

import { HygraphService } from '../../services/hygraph.service';
import { BlogArticle } from '../../models/blog.models';

@Component({
  selector: 'app-blog-detail',
  imports: [CommonModule, RouterModule, ClarityModule, MarkdownModule],
  templateUrl: './blog-detail.component.html',
  styleUrl: './blog-detail.component.css'
})
export class BlogDetailComponent implements OnInit, OnDestroy, AfterViewInit {
  article: BlogArticle | null = null;
  loading = true;
  error: string | null = null;
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private hygraphService: HygraphService
  ) {
    // Initialize Mermaid
    mermaid.initialize({
      startOnLoad: false,
      theme: 'default',
      securityLevel: 'loose',
    });
  }

  ngOnInit(): void {
    this.route.params.pipe(
      takeUntil(this.destroy$)
    ).subscribe(params => {
      const slug = params['slug'];
      if (slug) {
        this.loadArticle(slug);
      } else {
        this.router.navigate(['/blog']);
      }
    });
  }

  ngAfterViewInit(): void {
    // Render Mermaid diagrams after content is loaded
    if (this.article) {
      this.renderMermaidDiagrams();
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadArticle(slug: string): void {
    this.loading = true;
    this.error = null;

    this.hygraphService.getArticleBySlug(slug).subscribe({
      next: (article) => {
        this.article = article;
        this.loading = false;
        // Delay Mermaid rendering to ensure DOM is updated
        setTimeout(() => this.renderMermaidDiagrams(), 100);
      },
      error: (error) => {
        console.error('Error loading article:', error);
        this.error = 'Article not found or failed to load.';
        this.loading = false;
      }
    });
  }

  private async renderMermaidDiagrams(): Promise<void> {
    try {
      const mermaidElements = document.querySelectorAll('.mermaid');
      if (mermaidElements.length > 0) {
        await mermaid.run();
      }
    } catch (error) {
      console.error('Error rendering Mermaid diagrams:', error);
    }
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  goBack(): void {
    this.router.navigate(['/blog']);
  }

  retryLoading(): void {
    if (this.route.snapshot.params['slug']) {
      this.loadArticle(this.route.snapshot.params['slug']);
    }
  }

  // Custom renderer for Mermaid code blocks
  onMarkdownReady(): void {
    setTimeout(() => this.renderMermaidDiagrams(), 100);
  }
}
