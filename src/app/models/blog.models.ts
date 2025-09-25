export interface BlogAuthor {
  id: string;
  name: string;
  picture?: string | null;
}

export interface BlogArticle {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  publishedAt: string;
  updatedAt: string;
  tags?: string[];
  keywords?: string[];
  readingTime?: number;
  author?: BlogAuthor | null;
  coverImage?: {
    url: string;
    width?: number;
    height?: number;
    altText?: string | null;
  };
}

export interface Comment {
  id: string;
  postId: string;
  name: string;
  email: string;
  message: string;
  date: string;
}

export interface BlogResponse {
  articles: BlogArticle[];
}

export interface BlogApiResponse {
  data: {
    articles: BlogArticle[];
  };
}