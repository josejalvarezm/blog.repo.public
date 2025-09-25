import { InjectionToken } from '@angular/core';

export interface ApiConfig {
  baseUrl: string;
  endpoints: {
    articles: string;
    recent: string;
    articleBySlug: string;
  };
}

export const API_CONFIG = new InjectionToken<ApiConfig>('api.config');

export const defaultApiConfig: ApiConfig = {
  baseUrl: 'https://api.blog.josealvarez.dev',
  endpoints: {
    articles: '/articles',
    recent: '/recent',
    articleBySlug: '/articles'
  }
};