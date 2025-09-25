import { Component, OnInit, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { ClarityModule } from "@clr/angular";
import { BlogService } from "../../services/blog.service";
import { BlogArticle } from "../../models/blog.models";

@Component({
  selector: "app-blog-list",
  imports: [
    CommonModule,
    RouterModule,
    ClarityModule
  ],
  templateUrl: "./blog-list.component.html",
  styleUrl: "./blog-list.component.scss"
})
export class BlogListComponent implements OnInit {
  private blogService = inject(BlogService);

  articles: BlogArticle[] = [];
  featuredArticle: BlogArticle | null = null;
  regularArticles: BlogArticle[] = [];
  loading = true;
  error: string | null = null;

  ngOnInit(): void {
    this.loadArticles();
  }

  private loadArticles(): void {
    this.loading = true;
    this.blogService.getAllArticles().subscribe({
      next: (articles) => {
        // Defensive: articles may be undefined/null
        this.articles = Array.isArray(articles) ? articles : [];
        this.featuredArticle = this.articles.length > 0 ? this.articles[0] : null;
        this.regularArticles = this.articles.slice(1);
        this.loading = false;
      },
      error: (error) => {
        this.error = "Failed to load articles. Please try again later.";
        this.loading = false;
        console.error("Error loading articles:", error);
      }
    });
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  }

  trackByArticleId(index: number, article: BlogArticle): string {
    return article.slug;
  }
}