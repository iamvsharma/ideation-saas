/**
 * Modular Blog Engine - Public Export Layer
 * This file serves as the definitive public API for the module.
 * Designed to be tree-shakable and future-proof for NPM packaging.
 */

// 1. Core Module Controller
export { BlogModule } from './blog-module';

// 2. Specialized Services
export * from './services';

// 3. API Route Handlers (Factory Pattern)
export * from './api';

// 4. UI Components (Public, Admin, and Pages)
export * from './components';

// 5. Domain Types & Interfaces
export * from './types';

// 6. Configuration System
export * from './config';

// 7. Database Schema
export * from './db/schema';

// 8. Frontend Hooks
export * from './hooks/use-blog';
export * from './hooks/use-post-editor';

// 9. Utilities
export * from './utils/blog-utils';

/**
 * Namespaced Export (Advanced)
 * Allows developers to access the module via: import { Blog } from "@/modules/blog";
 */
export * as Blog from './index';
