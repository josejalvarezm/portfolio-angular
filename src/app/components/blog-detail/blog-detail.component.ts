import { Component, OnInit, OnDestroy, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ClarityModule } from '@clr/angular';
import { MarkdownModule, MarkdownService } from 'ngx-markdown';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import mermaid from 'mermaid';

import { HygraphService } from '../../services/hygraph.service';
import { MockBlogService } from '../../services/mock-blog.service';
import { BlogArticle } from '../../models/blog.models';

@Component({
  selector: 'app-blog-detail',
  imports: [CommonModule, RouterModule, ClarityModule, MarkdownModule],
  templateUrl: './blog-detail.component.html',
  styleUrl: './blog-detail.component.css'
})
export class BlogDetailComponent implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('markdownContainer', { static: false }) markdownContainer!: ElementRef;
  
  article: BlogArticle | null = null;
  loading = true;
  error: string | null = null;
  processedContent: string = '';
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private hygraphService: HygraphService,
    private mockBlogService: MockBlogService,
    private markdownService: MarkdownService
  ) {
    // Initialize Mermaid
    mermaid.initialize({
      startOnLoad: false,
      theme: 'default',
      securityLevel: 'loose',
      fontFamily: 'Arial, sans-serif'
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

    this.mockBlogService.getArticleBySlug(slug).subscribe({
      next: (article) => {
        this.article = article;
        if (article?.content) {
          this.processMarkdownContent(article.content);
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading article:', error);
        this.error = 'Article not found or failed to load.';
        this.loading = false;
      }
    });
  }

  private async processMarkdownContent(content: string): Promise<void> {
    try {
      // Process markdown to HTML
      const htmlContent = await this.markdownService.parse(content);
      
      // Process Mermaid diagrams
      const processedHtml = await this.processMermaidDiagrams(htmlContent);
      
      this.processedContent = processedHtml;
      
      // Trigger Mermaid rendering after content is set
      setTimeout(() => this.renderMermaidDiagrams(), 100);
    } catch (error) {
      console.error('Error processing markdown content:', error);
      this.processedContent = content; // Fallback to raw content
    }
  }

  private async processMermaidDiagrams(htmlContent: string): Promise<string> {
    // Replace code blocks with mermaid class
    const mermaidRegex = /<pre><code class="language-mermaid">([\s\S]*?)<\/code><\/pre>/g;
    
    let processedContent = htmlContent.replace(mermaidRegex, (match, code) => {
      const decodedCode = code
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'");
      
      return `<div class="mermaid">${decodedCode.trim()}</div>`;
    });

    // Also handle plain mermaid code blocks without language specification
    const simpleMermaidRegex = /```mermaid\n([\s\S]*?)\n```/g;
    processedContent = processedContent.replace(simpleMermaidRegex, (match, code) => {
      return `<div class="mermaid">${code.trim()}</div>`;
    });

    return processedContent;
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
