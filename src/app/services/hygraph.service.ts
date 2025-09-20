import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { BlogArticle, BlogListResponse, BlogDetailResponse, HygraphResponse } from '../models/blog.models';

@Injectable({
  providedIn: 'root'
})
export class HygraphService {
  private readonly apiUrl = 'https://api.blog.{YOUR_DOMAIN}';

  constructor(private http: HttpClient) {}

  // No longer need headers - Worker handles authentication

  getAllArticles(): Observable<BlogArticle[]> {
    return this.http.get<{ articles: BlogArticle[] }>(`${this.apiUrl}/articles`)
      .pipe(map(response => response.articles || []));
  }

  getArticleBySlug(slug: string): Observable<BlogArticle> {
    return this.http.get<{ article: BlogArticle }>(`${this.apiUrl}/articles/${slug}`)
      .pipe(map(response => response.article));
  }

  getRecentArticles(limit: number = 5): Observable<BlogArticle[]> {
    return this.http.get<{ articles: BlogArticle[] }>(`${this.apiUrl}/recent?limit=${limit}`)
      .pipe(map(response => response.articles || []));
  }
}