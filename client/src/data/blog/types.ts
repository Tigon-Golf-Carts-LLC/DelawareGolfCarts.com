export interface BlogInternalLink {
  url: string;
  anchor: string;
}

export interface BlogPost {
  slug: string;
  seoTitle: string;
  title: string;
  metaDescription: string;
  excerpt: string;
  targetCity: string | null;
  primaryKeyword: string;
  semanticKeywords: string[];
  publishDate: string;
  modifiedDate: string;
  author: string;
  category: string;
  tags: string[];
  heroImage: string;
  heroImageAlt: string;
  isPillar: boolean;
  relatedSlugs: string[];
  internalLinks: BlogInternalLink[];
  body: string;
}

export const BLOG_AUTHOR = "Delaware Golf Carts Team";
export const SITE_URL = "https://delawaregolfcarts.com";
export const POSTS_PER_PAGE = 6;
