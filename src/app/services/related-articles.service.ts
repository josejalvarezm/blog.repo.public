import { Injectable, inject, InjectionToken } from '@angular/core';
import { Observable, map } from 'rxjs';
import { BlogArticle } from '../models/blog.models';
import { BlogService } from './blog.service';

export interface RelatedArticlesStrategy {
  getRelatedArticles(currentArticle: BlogArticle, limit?: number): Observable<BlogArticle[]>;
}

export const RELATED_ARTICLES_STRATEGY = new InjectionToken<RelatedArticlesStrategy>('RelatedArticlesStrategy');

@Injectable({
  providedIn: 'root'
})
export class TagBasedRelatedStrategy implements RelatedArticlesStrategy {
  private blogService = inject(BlogService);

  getRelatedArticles(currentArticle: BlogArticle, limit = 3): Observable<BlogArticle[]> {
    return this.blogService.getAllArticles().pipe(
      map(articles => {
        // Filter out current article
        const otherArticles = articles.filter(article => article.slug !== currentArticle.slug);
        
        // If current article has tags, find articles with matching tags
        if (currentArticle.tags && currentArticle.tags.length > 0) {
          const scoredArticles = otherArticles.map(article => {
            const matchingTags = article.tags?.filter(tag => 
              currentArticle.tags?.includes(tag)
            ) || [];
            
            const keywordMatches = article.keywords?.filter(keyword =>
              currentArticle.keywords?.includes(keyword) ||
              currentArticle.tags?.includes(keyword)
            ) || [];
            
            return {
              article,
              score: matchingTags.length * 2 + keywordMatches.length
            };
          });
          
          // Sort by score and return top articles
          return scoredArticles
            .filter(item => item.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, limit)
            .map(item => item.article);
        }
        
        // Fallback: return most recent articles
        return otherArticles
          .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
          .slice(0, limit);
      })
    );
  }
}

@Injectable({
  providedIn: 'root'
})
export class RelatedArticlesService {
  private strategy = inject(RELATED_ARTICLES_STRATEGY);

  getRelatedArticles(currentArticle: BlogArticle, limit?: number): Observable<BlogArticle[]> {
    return this.strategy.getRelatedArticles(currentArticle, limit);
  }
}