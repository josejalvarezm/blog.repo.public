import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { BlogArticle } from '../models/blog.models';
import { API_CONFIG } from '../config/api.config';

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  private http = inject(HttpClient);
  private config = inject(API_CONFIG);
  
  getAllArticles(): Observable<BlogArticle[]> {
    const url = `${this.config.baseUrl}${this.config.endpoints.articles}`;
    return this.http.get<{ articles: BlogArticle[] }>(url).pipe(
      map(response => response.articles || [])
    );
  }

  getRecentArticles(limit = 5): Observable<BlogArticle[]> {
    const url = `${this.config.baseUrl}${this.config.endpoints.recent}?limit=${limit}`;
    return this.http.get<{ articles: BlogArticle[] }>(url).pipe(
      map(response => response.articles || [])
    );
  }

  getArticleBySlug(slug: string): Observable<BlogArticle | null> {
    const url = `${this.config.baseUrl}${this.config.endpoints.articleBySlug}/${slug}`;
    return this.http.get<{ article: BlogArticle }>(url).pipe(
      map(response => response.article || null)
    );
  }
}