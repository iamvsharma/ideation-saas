import { BlogPost, SEOMetadata } from '../types';
import { BlogConfig } from '../config/config.types';

export class SEOService {
  /**
   * Generates Next.js compatible metadata based on post content and config.
   */
  generateMetadata(post: BlogPost, config: BlogConfig) {
    const title = post.seo?.title || post.title;
    const description = post.seo?.description || post.excerpt || config.seo.defaultMetaDescription;
    const url = `${config.basePath}/${post.slug}`;

    return {
      title: `${title} | ${config.seo.defaultMetaTitle}`,
      description,
      openGraph: {
        title,
        description,
        url,
        type: 'article',
        publishedTime: post.publishedAt?.toISOString(),
        authors: [post.authorId.toString()],
        images: post.coverImage ? [{ url: post.coverImage }] : [],
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: post.coverImage ? [post.coverImage] : [],
      },
    };
  }

  /**
   * Generates Schema.org JSON-LD for search engines.
   */
  generateJsonLd(post: BlogPost) {
    return {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      image: post.coverImage,
      datePublished: post.publishedAt?.toISOString(),
      dateModified: post.updatedAt.toISOString(),
      author: {
        '@type': 'Person',
        name: post.authorId.toString(),
      },
      description: post.excerpt,
    };
  }
}
