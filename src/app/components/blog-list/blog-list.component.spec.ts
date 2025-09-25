import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ClarityModule } from '@clr/angular';
import { of } from 'rxjs';

import { BlogListComponent } from './blog-list.component';
import { BlogService } from '../../services/blog.service';

describe('BlogListComponent', () => {
  let component: BlogListComponent;
  let fixture: ComponentFixture<BlogListComponent>;
  let blogService: jasmine.SpyObj<BlogService>;

  beforeEach(async () => {
    const blogServiceSpy = jasmine.createSpyObj('BlogService', ['getAllArticles']);
    
    await TestBed.configureTestingModule({
      imports: [BlogListComponent, HttpClientTestingModule, ClarityModule],
      providers: [
        { provide: BlogService, useValue: blogServiceSpy }
      ]
    })
    .compileComponents();

    blogService = TestBed.inject(BlogService) as jasmine.SpyObj<BlogService>;
    
    // Setup mock responses
    blogService.getAllArticles.and.returnValue(of([]));

    fixture = TestBed.createComponent(BlogListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load articles on init', () => {
    expect(blogService.getAllArticles).toHaveBeenCalled();
  });
});
