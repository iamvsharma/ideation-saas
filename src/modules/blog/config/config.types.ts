import { BlogStatus, BlogPost } from '../types';

export interface BlogConfig {
  /** Core Settings */
  basePath: string;
  adminPath: string;
  defaultStatus: BlogStatus;
  enableDrafts: boolean;

  /** SEO Settings */
  seo: {
    enableSEO: boolean;
    defaultMetaTitle: string;
    defaultMetaDescription: string;
    enableSitemap: boolean;
  };

  /** Feature Flags */
  features: {
    enableAI: boolean;
    enableAnalytics: boolean;
    enableComments: boolean;
    enableScheduling: boolean;
  };

  /** Editor Settings */
  editor: {
    type: 'tiptap' | 'markdown';
    enableImages: boolean;
    enableLinks: boolean;
    enableHeadings: boolean;
  };

  /** CTA / Conversion Settings */
  cta: {
    enableCTA: boolean;
    defaultCTA: {
      title: string;
      description: string;
      buttonText: string;
      redirectUrl: string;
    };
  };

  /** Revalidation Settings (Next.js specific) */
  revalidation: {
    enableRevalidation: boolean;
    paths: string[] | ((post: BlogPost) => string[]);
  };

  /** Hooks / Lifecycle Extensibility */
  hooks: {
    beforeCreate?: (data: any) => Promise<any>;
    afterCreate?: (post: BlogPost) => Promise<void>;
    beforePublish?: (post: BlogPost) => Promise<void>;
    afterPublish?: (post: BlogPost) => Promise<void>;
  };
}

/** Utility type for partial overrides from the host app */
export type PartialBlogConfig = {
  [K in keyof BlogConfig]?: BlogConfig[K] extends object 
    ? Partial<BlogConfig[K]> 
    : BlogConfig[K];
};
