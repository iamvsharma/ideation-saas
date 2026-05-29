import { BlogConfig } from './config.types';

export const defaultConfig: BlogConfig = {
  basePath: '/blog',
  adminPath: '/admin/blog',
  defaultStatus: 'draft',
  enableDrafts: true,

  seo: {
    enableSEO: true,
    defaultMetaTitle: 'Our Blog | Latest Insights',
    defaultMetaDescription: 'Read the latest updates and insights from our team.',
    enableSitemap: true,
  },

  features: {
    enableAI: false,
    enableAnalytics: true,
    enableComments: false,
    enableScheduling: false,
  },

  editor: {
    type: 'tiptap',
    enableImages: true,
    enableLinks: true,
    enableHeadings: true,
  },

  cta: {
    enableCTA: true,
    defaultCTA: {
      title: 'Get Started with Our SaaS',
      description: 'Join thousands of founders building with zero-touch.',
      buttonText: 'Sign Up Free',
      redirectUrl: '/auth/signup',
    },
  },

  revalidation: {
    enableRevalidation: true,
    paths: (post) => [`/blog`, `/blog/${post.slug}`],
  },

  hooks: {},
};
