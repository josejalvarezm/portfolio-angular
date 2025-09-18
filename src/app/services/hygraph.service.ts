import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { BlogArticle, BlogListResponse, BlogDetailResponse, HygraphResponse } from '../models/blog.models';

@Injectable({
  providedIn: 'root'
})
export class HygraphService {
  private readonly apiUrl = 'https://eu-west-2.cdn.hygraph.com/content/cmffdtx6d014h07wh7tun2xkg/master';
  private readonly token = 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImdjbXMtbWFpbi1wcm9kdWN0aW9uIn0.eyJ2ZXJzaW9uIjozLCJpYXQiOjE3NTc1OTM3NjQsImF1ZCI6WyJodHRwczovL2FwaS1ldS13ZXN0LTIuaHlncmFwaC5jb20vdjIvY21mZmR0eDZkMDE0aDA3d2g3dHVuMnhrZy9tYXN0ZXIiLCJtYW5hZ2VtZW50LW5leHQuZ3JhcGhjbXMuY29tIl0sImlzcyI6Imh0dHBzOi8vbWFuYWdlbWVudC1ldS13ZXN0LTIuaHlncmFwaC5jb20vIiwic3ViIjoiMGVjMzhiZTMtYmNhNi00OWMzLWFhNjQtYWJlMTA5Njk1OGM4IiwianRpIjoiY2thNWoyZW9iMDN0YzAxd2gwZGZkNjdyeSJ9.r1zxS2YDb_p3hV5alysvjEUt6_yQ3AsXshuD9J5LPHGZ48slR40KyV4_kohlldYjDjZE2z8paXy8nAdOloOcn3HL4Lu4V3M2dFIrB1q1z4d36L3EwR6jyV6o_1Xnhz2eQgtFndi8uFCfFaPVcg3U5keL-BGdPhf6VaS4BXyQ1LIjCiXCQanH6iG7d48n8xTl6FKr0R4TlAUXEz3nnnv23RXr0Kigsj5H-9ogTSYQP3mJt-j-QjO49WTr0JGIpGUxj89SUCHRaIyo-MSuuI7T7XgrvqSTuf6eC00o7FSLUPX9DL_vK9x4wGDBcWZBnlO0-VZEpS1JMWH1BNvRtmPxsTgsZT6ky8GaB2eeVECYeuOdmBdFqwBzrvxyQ8vWDNGCAcCii6UFyOe8YA2Vc26gDdvMGa7rrxeKZ74ve_CkrujP-EJNbKX2Rq8ujjIq91XACVqc3CfQFWpUhuIBkQSSZ5jFr7qc7i0-6kOggXXf54ev1bjGNg_MG9O5ZTHEBQMkM9uK4olUbjMrVqoMQqDLQjotlFhWOOzXIk234FSL4BUXkGbHTWq5D51-kx-N2x2Ba0mrT5x2u3x6WwznQFRKtDcmOo4EdQ6PeAOtG6gHHrj7mvmw6Ot-4JWK9we9NOepefRLNC1YkluMzW4PynHgGHpHaLDsbVoFbvhKGJbOEQ0';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.token}`
    });
  }

  private executeQuery<T>(query: string, variables: any = {}): Observable<T> {
    const body = {
      query,
      variables
    };

    return this.http.post<HygraphResponse<T>>(
      this.apiUrl,
      body,
      { headers: this.getHeaders() }
    ).pipe(
      map(response => {
        if (response.errors && response.errors.length > 0) {
          throw new Error(response.errors[0].message);
        }
        return response.data;
      })
    );
  }

  getAllArticles(): Observable<BlogArticle[]> {
    const query = `
      query GetAllArticles {
        articles(orderBy: publishedAt_DESC) {
          id
          title
          content
          excerpt
          slug
          publishedAt
          updatedAt
          tags
          featuredImage {
            url
          }
          author {
            name
            avatar {
              url
            }
          }
        }
      }
    `;

    return this.executeQuery<BlogListResponse>(query)
      .pipe(map(response => response.articles));
  }

  getArticleBySlug(slug: string): Observable<BlogArticle> {
    const query = `
      query GetArticleBySlug($slug: String!) {
        article(where: { slug: $slug }) {
          id
          title
          content
          excerpt
          slug
          publishedAt
          updatedAt
          tags
          featuredImage {
            url
          }
          author {
            name
            avatar {
              url
            }
          }
        }
      }
    `;

    return this.executeQuery<BlogDetailResponse>(query, { slug })
      .pipe(map(response => response.article));
  }

  getRecentArticles(limit: number = 5): Observable<BlogArticle[]> {
    const query = `
      query GetRecentArticles($limit: Int!) {
        articles(orderBy: publishedAt_DESC, first: $limit) {
          id
          title
          excerpt
          slug
          publishedAt
          featuredImage {
            url
          }
          author {
            name
          }
        }
      }
    `;

    return this.executeQuery<BlogListResponse>(query, { limit })
      .pipe(map(response => response.articles));
  }
}