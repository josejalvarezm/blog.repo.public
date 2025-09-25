import { Injectable, inject } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Comment } from '../models/blog.models';

export interface CreateCommentRequest {
  name: string;
  email: string;
  message: string;
  articleId: string;
}

export abstract class CommentRepository {
  abstract getCommentsByArticle(articleId: string): Observable<Comment[]>;
  abstract createComment(comment: CreateCommentRequest): Observable<Comment>;
  abstract deleteComment(commentId: string): Observable<boolean>;
}

@Injectable({
  providedIn: 'root'
})
export class MockCommentRepository extends CommentRepository {
  private mockComments: Comment[] = [
    {
      id: '1',
      postId: 'any',
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      message: 'Great article! This really helped me understand the concepts better.',
      date: new Date(Date.now() - 86400000).toISOString()
    },
    {
      id: '2',
      postId: 'any',
      name: 'Mike Chen',
      email: 'mike@example.com',
      message: 'Thanks for sharing this. Looking forward to trying it out in my project.',
      date: new Date(Date.now() - 172800000).toISOString()
    }
  ];

  getCommentsByArticle(articleId: string): Observable<Comment[]> {
    return of(this.mockComments.filter(c => c.postId === articleId || c.postId === 'any'))
      .pipe(delay(300));
  }

  createComment(request: CreateCommentRequest): Observable<Comment> {
    const newComment: Comment = {
      id: Date.now().toString(),
      postId: request.articleId,
      name: request.name,
      email: request.email,
      message: request.message,
      date: new Date().toISOString()
    };
    
    this.mockComments.unshift(newComment);
    return of(newComment).pipe(delay(500));
  }

  deleteComment(commentId: string): Observable<boolean> {
    const index = this.mockComments.findIndex(c => c.id === commentId);
    if (index > -1) {
      this.mockComments.splice(index, 1);
      return of(true).pipe(delay(300));
    }
    return of(false).pipe(delay(300));
  }
}

@Injectable({
  providedIn: 'root'
})
export class CommentService {
  private repository = inject(CommentRepository);

  getComments(articleId: string): Observable<Comment[]> {
    return this.repository.getCommentsByArticle(articleId);
  }

  // Alias method for compatibility with BlogDetailComponent
  getCommentsByPostId(postId: string): Observable<Comment[]> {
    return this.getComments(postId);
  }

  submitComment(comment: CreateCommentRequest): Observable<Comment> {
    return this.repository.createComment(comment);
  }

  // Alias method for compatibility with BlogDetailComponent
  addComment(commentData: { name: string; email: string; message: string; postId: string }): Observable<Comment> {
    const request: CreateCommentRequest = {
      name: commentData.name,
      email: commentData.email,
      message: commentData.message,
      articleId: commentData.postId
    };
    return this.submitComment(request);
  }

  removeComment(commentId: string): Observable<boolean> {
    return this.repository.deleteComment(commentId);
  }
}