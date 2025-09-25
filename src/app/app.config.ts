import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { importProvidersFrom, SecurityContext } from '@angular/core';
import { MarkdownModule } from 'ngx-markdown';
import { API_CONFIG, defaultApiConfig } from './config/api.config';
import { BlogService } from './services/blog.service';
import { CommentService, CommentRepository, MockCommentRepository } from './services/comment.service';
import { RelatedArticlesService, RELATED_ARTICLES_STRATEGY, TagBasedRelatedStrategy } from './services/related-articles.service';
import { ModalService } from './services/modal.service';
import { DiagramService } from './services/diagram.service';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),
    provideAnimations(),
    { provide: API_CONFIG, useValue: defaultApiConfig },
    { provide: CommentRepository, useClass: MockCommentRepository },
    { provide: RELATED_ARTICLES_STRATEGY, useClass: TagBasedRelatedStrategy },
    BlogService,
    CommentService,
    RelatedArticlesService,
    ModalService,
    DiagramService,
    importProvidersFrom(
      MarkdownModule.forRoot({
        sanitize: SecurityContext.HTML
      })
    )
  ]
};
