import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRoute } from '@angular/router';
import { MarkdownModule } from 'ngx-markdown';
import { ClarityModule } from '@clr/angular';
import { of } from 'rxjs';

import { BlogDetailComponent } from './blog-detail.component';
import { BlogService } from '../../services/blog.service';
import { CommentRepository, MockCommentRepository } from '../../services/comment.service';
import { RELATED_ARTICLES_STRATEGY, TagBasedRelatedStrategy } from '../../services/related-articles.service';

describe('BlogDetailComponent', () => {
  let component: BlogDetailComponent;
  let fixture: ComponentFixture<BlogDetailComponent>;
  let blogService: jasmine.SpyObj<BlogService>;

  beforeEach(async () => {
    const blogServiceSpy = jasmine.createSpyObj('BlogService', ['getArticleBySlug', 'getAllArticles']);
    const activatedRouteMock = {
      params: of({ slug: 'test-slug' }),
      paramMap: of(new Map([['slug', 'test-slug']])),
      snapshot: { paramMap: { get: () => 'test-slug' } }
    };

    await TestBed.configureTestingModule({
      imports: [BlogDetailComponent, HttpClientTestingModule, MarkdownModule.forRoot(), ClarityModule],
      providers: [
        { provide: BlogService, useValue: blogServiceSpy },
        { provide: ActivatedRoute, useValue: activatedRouteMock },
        { provide: CommentRepository, useClass: MockCommentRepository },
        { provide: RELATED_ARTICLES_STRATEGY, useClass: TagBasedRelatedStrategy }
      ]
    })
    .compileComponents();

    blogService = TestBed.inject(BlogService) as jasmine.SpyObj<BlogService>;
    
    // Setup mock response
    blogService.getArticleBySlug.and.returnValue(of({
      id: '1',
      title: 'Test Article',
      slug: 'test-slug',
      content: '<p>Test content</p>',
      tags: ['test'],
      keywords: ['test'],
      publishedAt: '2025-01-01',
      updatedAt: '2025-01-01',
      readingTime: 5,
      author: {
        id: 'author-1',
        name: 'Test Author',
        picture: null
      }
    }));

    blogService.getAllArticles.and.returnValue(of([]));

    fixture = TestBed.createComponent(BlogDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
