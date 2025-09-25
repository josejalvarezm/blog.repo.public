import { Component, OnInit, AfterViewInit, ElementRef, inject, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MarkdownComponent } from 'ngx-markdown';
import { ClarityModule } from '@clr/angular';
import { Subscription } from 'rxjs';
import { BlogService } from '../../services/blog.service';
import { CommentService } from '../../services/comment.service';
import { RelatedArticlesService } from '../../services/related-articles.service';
import { ModalService } from '../../services/modal.service';
import { DiagramService } from '../../services/diagram.service';
import { BlogArticle, Comment } from '../../models/blog.models';

@Component({
  selector: 'app-blog-detail',
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    MarkdownComponent,
    ClarityModule
  ],
  templateUrl: './blog-detail.component.html',
  styleUrl: './blog-detail.component.scss'
})
export class BlogDetailComponent implements OnInit, AfterViewInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private blogService = inject(BlogService);
  private commentService = inject(CommentService);
  private relatedArticlesService = inject(RelatedArticlesService);
  private modalService = inject(ModalService);
  private diagramService = inject(DiagramService);
  private elementRef = inject(ElementRef);
  private formBuilder = inject(FormBuilder);

  article: BlogArticle | null = null;
  loading = true;
  error: string | null = null;
  
  // Related articles and comments
  relatedArticles: BlogArticle[] = [];
  comments: Comment[] = [];
  
  // Comment form
  commentForm: FormGroup;
  submittingComment = false;
  
  // Modal for zoomed diagrams
  showDiagramModal = false;
  private diagramsRendered = false;
  
  // Subscription management
  private subscriptions: Subscription[] = [];

  constructor() {
    // Initialize comment form
    this.commentForm = this.formBuilder.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    // Close any existing modals when navigating to a new article
    this.modalService.closeModal();
    
    const routeParamsSub = this.route.params.subscribe(params => {
      const slug = params['slug'];
      if (slug) {
        // Close modal when loading new article
        this.modalService.closeModal();
        this.loadArticle(slug);
      }
    });
    this.subscriptions.push(routeParamsSub);

    // Subscribe to modal state
    const modalStateSub = this.modalService.getModalState().subscribe(modalState => {
      this.showDiagramModal = modalState.isOpen;
      
      // When modal opens with diagram content, render it
      if (modalState.isOpen && modalState.type === 'diagram' && modalState.content) {
        setTimeout(() => {
          const modalContainer = document.getElementById('modal-diagram-container');
          if (modalContainer) {
            modalContainer.innerHTML = modalState.content!; // We already checked content exists above
            this.setupZoomAndPan(modalContainer);
          }
        }, 100); // Small delay to ensure modal is rendered
      }
    });
    this.subscriptions.push(modalStateSub);
  }

  ngOnDestroy(): void {
    // Close modal when component is destroyed
    this.modalService.closeModal();
    
    // Unsubscribe from all subscriptions
    this.subscriptions.forEach(sub => sub.unsubscribe());
    this.subscriptions = [];
  }

  ngAfterViewInit(): void {
    // Render mermaid diagrams after view init (fallback)
    if (!this.diagramsRendered) {
      setTimeout(() => this.renderMermaidDiagrams(), 500);
    }
  }

  onMarkdownReady(): void {
    // Markdown content is ready - render mermaid diagrams
    // Use longer delay for F5 refresh scenarios
    setTimeout(() => {
      if (!this.diagramsRendered) {
        this.renderMermaidDiagrams();
      }
    }, 500);
    
    // Also try again after a longer delay to catch edge cases
    setTimeout(() => {
      if (!this.diagramsRendered) {
        this.renderMermaidDiagrams();
      }
    }, 1000);
  }

  private loadArticle(slug: string): void {
    this.loading = true;
    this.diagramsRendered = false; // Reset diagram rendering flag
    this.modalService.closeModal(); // Ensure modal is closed when loading new article
    
    this.blogService.getArticleBySlug(slug).subscribe({
      next: (article) => {
        this.article = article;
        this.loading = false;
        // Load related content using extracted services
        this.loadRelatedArticles();
        this.loadComments();
        
        // Multiple attempts to render mermaid diagrams for F5 refresh reliability
        setTimeout(() => this.renderMermaidDiagrams(), 300);
        setTimeout(() => {
          if (!this.diagramsRendered) {
            this.renderMermaidDiagrams();
          }
        }, 800);
        setTimeout(() => {
          if (!this.diagramsRendered) {
            this.renderMermaidDiagrams();
          }
        }, 1500);
      },
      error: (error) => {
        this.error = 'Failed to load article. Please try again later.';
        this.loading = false;
        console.error('Error loading article:', error);
      }
    });
  }

  private loadRelatedArticles(): void {
    if (this.article) {
      this.relatedArticlesService.getRelatedArticles(this.article).subscribe({
        next: (articles) => {
          this.relatedArticles = articles;
        },
        error: (error) => {
          console.error('Error loading related articles:', error);
        }
      });
    }
  }

  private loadComments(): void {
    if (this.article) {
      this.commentService.getCommentsByPostId(this.article.id).subscribe({
        next: (comments) => {
          this.comments = comments;
        },
        error: (error) => {
          console.error('Error loading comments:', error);
        }
      });
    }
  }

  onSubmitComment(): void {
    if (this.commentForm.valid && !this.submittingComment && this.article) {
      this.submittingComment = true;
      
      const formValue = this.commentForm.value;
      const newComment: Omit<Comment, 'id' | 'date'> = {
        postId: this.article.id,
        name: formValue.name,
        email: formValue.email,
        message: formValue.message
      };

      this.commentService.addComment(newComment).subscribe({
        next: (comment) => {
          this.comments.unshift(comment);
          this.commentForm.reset();
          this.submittingComment = false;
        },
        error: (error) => {
          console.error('Error submitting comment:', error);
          this.submittingComment = false;
        }
      });
    }
  }

  private renderMermaidDiagrams(): void {
    if (this.diagramsRendered) return;
    
    const container = this.elementRef.nativeElement;
    this.diagramService.renderMermaidDiagrams(container).then(() => {
      this.diagramsRendered = true;
    }).catch((error) => {
      console.error('Failed to render diagrams:', error);
    });
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  closeDiagramModal(): void {
    this.modalService.closeDiagramModal();
  }

  private setupZoomAndPan(container: HTMLElement): void {
    const svg = container.querySelector('svg');
    if (!svg) return;

    let scale = 1;
    let translateX = 0;
    let translateY = 0;
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let startTranslateX = 0;
    let startTranslateY = 0;

    // Set initial styles
    svg.style.cursor = 'grab';
    svg.style.transition = 'transform 0.1s ease-out';
    svg.style.transformOrigin = '0 0'; // Set origin to top-left for predictable transforms
    container.style.overflow = 'hidden';

    const updateTransform = () => {
      svg.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale})`;
    };

    // Mouse wheel zoom
    container.addEventListener('wheel', (e: WheelEvent) => {
      e.preventDefault();
      const rect = container.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      // Smaller zoom steps for smoother experience
      const delta = e.deltaY > 0 ? 0.95 : 1.05;
      const oldScale = scale;
      const newScale = Math.max(0.1, Math.min(5, scale * delta));

      // Only proceed if scale actually changed
      if (newScale === oldScale) return;

        // Calculate the point in the SVG coordinate space that's under the mouse
      const svgX = (mouseX - translateX) / oldScale;
      const svgY = (mouseY - translateY) / oldScale;

      // Update scale
      scale = newScale;

      // Adjust translation so the same SVG point stays under the mouse
      translateX = mouseX - svgX * scale;
      translateY = mouseY - svgY * scale;

      updateTransform();
    });

    // Mouse drag pan
    container.addEventListener('mousedown', (e: MouseEvent) => {
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      startTranslateX = translateX;
      startTranslateY = translateY;
      svg.style.cursor = 'grabbing';
      e.preventDefault();
    });

    document.addEventListener('mousemove', (e: MouseEvent) => {
      if (!isDragging) return;
      e.preventDefault();
      
      translateX = startTranslateX + (e.clientX - startX);
      translateY = startTranslateY + (e.clientY - startY);
      updateTransform();
    });

    document.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        svg.style.cursor = 'grab';
      }
    });

    // Double-click reset
    container.addEventListener('dblclick', (e: MouseEvent) => {
      e.preventDefault();
      
      // Reset to initial centered state
      const containerRect = container.getBoundingClientRect();
      const svgRect = svg.getBoundingClientRect();
      
      const scaleX = (containerRect.width * 0.9) / (svgRect.width / scale);
      const scaleY = (containerRect.height * 0.9) / (svgRect.height / scale);
      const resetScale = Math.min(1, scaleX, scaleY);
      
      scale = resetScale;
      translateX = 0;
      translateY = 0;
      updateTransform();
    });

    // Initial positioning - center the diagram
    setTimeout(() => {
      const containerRect = container.getBoundingClientRect();
      const svgRect = svg.getBoundingClientRect();
      
      // Start with diagram centered by CSS flexbox
      translateX = 0;
      translateY = 0;
      
      // If diagram is larger than container, scale it down to fit
      const scaleX = (containerRect.width * 0.9) / svgRect.width;
      const scaleY = (containerRect.height * 0.9) / svgRect.height;
      const initialScale = Math.min(1, scaleX, scaleY); // 90% of container size
      
      scale = initialScale;
      
      updateTransform();
    }, 150);
  }
}
