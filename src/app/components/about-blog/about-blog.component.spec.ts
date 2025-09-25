import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { ClarityModule } from '@clr/angular';

import { AboutBlogComponent } from './about-blog.component';

describe('AboutBlogComponent', () => {
  let component: AboutBlogComponent;
  let fixture: ComponentFixture<AboutBlogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutBlogComponent, RouterTestingModule, ClarityModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AboutBlogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
