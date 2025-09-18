import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClarityModule } from '@clr/angular';
import { MockBlogService } from '../../services/mock-blog.service';
import { BlogArticle } from '../../models/blog.models';

@Component({
  selector: 'app-blog-list',
  imports: [CommonModule, RouterModule, ClarityModule],
  templateUrl: './blog-list.component.html',
  styleUrl: './blog-list.component.css'
})
export class BlogListComponent implements OnInit {
  articles: BlogArticle[] = [];
  loading = true;
  error: string | null = null;

  constructor(private mockBlogService: MockBlogService) {}

  ngOnInit(): void {
    this.loadArticles();
  }

  private loadArticles(): void {
    this.loading = true;
    this.error = null;

    this.mockBlogService.getAllArticles().subscribe({
      next: (articles: BlogArticle[]) => {
        this.articles = articles;
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Error loading articles:', error);
        this.error = 'Failed to load articles. Please try again later.';
        this.loading = false;
      }
    });
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  retryLoading(): void {
    this.loadArticles();
  }

  trackByArticleId(index: number, article: BlogArticle): string {
    return article.id;
  }
}
