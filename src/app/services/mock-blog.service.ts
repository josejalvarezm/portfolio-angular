import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { BlogArticle } from '../models/blog.models';

@Injectable({
  providedIn: 'root'
})
export class MockBlogService {
  private mockArticles: BlogArticle[] = [
    {
      id: '1',
      title: 'Getting Started with Mermaid Diagrams',
      content: `## Executive Summary

This article demonstrates how to create beautiful diagrams using Mermaid syntax in markdown.

# Example: Simple Flowchart in Mermaid

\`\`\`mermaid
flowchart TD
    A[Start] --> B{Is it working?}
    B -- Yes --> C[Ship it]
    B -- No --> D[Fix it]
    D --> B
\`\`\`

## Architecture Diagram

Here's a more complex example showing a system architecture:

\`\`\`mermaid
graph TB
    User[User] --> Frontend[Frontend App]
    Frontend --> API[API Gateway]
    API --> Auth[Auth Service]
    API --> Blog[Blog Service]
    Blog --> DB[(Database)]
    Auth --> UserDB[(User Database)]
\`\`\`

## Sequence Diagram

And here's a sequence diagram:

\`\`\`mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant API
    participant Database
    
    User->>Frontend: Request blog post
    Frontend->>API: GET /api/posts/123
    API->>Database: SELECT * FROM posts WHERE id=123
    Database-->>API: Post data
    API-->>Frontend: JSON response
    Frontend-->>User: Rendered blog post
\`\`\`

This demonstrates the power of combining markdown with Mermaid for technical documentation.`,
      excerpt: 'Learn how to create beautiful diagrams using Mermaid syntax in your blog posts.',
      slug: 'getting-started-with-mermaid',
      publishedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      tags: ['mermaid', 'diagrams', 'documentation'],
      featuredImage: {
        url: 'https://via.placeholder.com/800x400/007ACC/FFFFFF?text=Mermaid+Diagrams'
      },
      author: {
        name: 'Jose Alvarez'
      }
    },
    {
      id: '2',
      title: 'Building Modern Web Applications',
      content: `# Building Modern Web Applications

Modern web development involves many technologies working together.

## Technology Stack

\`\`\`mermaid
graph LR
    A[Angular] --> B[TypeScript]
    A --> C[RxJS]
    A --> D[Clarity Design]
    E[Backend] --> F[Node.js]
    E --> G[GraphQL]
    E --> H[Database]
\`\`\`

This shows how different technologies integrate in a modern web application.

## Development Process

\`\`\`mermaid
gitgraph
    commit id: "Initial setup"
    branch develop
    checkout develop
    commit id: "Add components"
    commit id: "Add services"
    checkout main
    merge develop
    commit id: "Release v1.0"
\`\`\`

## Conclusion

Modern web development requires understanding how these pieces fit together.`,
      excerpt: 'Understanding the modern web development landscape and technology integration.',
      slug: 'building-modern-web-applications',
      publishedAt: new Date(Date.now() - 86400000).toISOString(), // Yesterday
      updatedAt: new Date(Date.now() - 86400000).toISOString(),
      tags: ['web-development', 'angular', 'architecture'],
      author: {
        name: 'Jose Alvarez'
      }
    }
  ];

  getAllArticles(): Observable<BlogArticle[]> {
    return of(this.mockArticles);
  }

  getArticleBySlug(slug: string): Observable<BlogArticle> {
    const article = this.mockArticles.find(a => a.slug === slug);
    if (!article) {
      throw new Error('Article not found');
    }
    return of(article);
  }

  getRecentArticles(limit: number = 5): Observable<BlogArticle[]> {
    return of(this.mockArticles.slice(0, limit));
  }
}