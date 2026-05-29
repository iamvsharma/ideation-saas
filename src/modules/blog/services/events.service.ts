import { BlogEvent, BlogEventType } from '../types';

type BlogEventHandler = (event: BlogEvent) => void | Promise<void>;

export class BlogEventsService {
  private handlers: Map<BlogEventType, BlogEventHandler[]> = new Map();

  on(type: BlogEventType, handler: BlogEventHandler) {
    const existing = this.handlers.get(type) || [];
    this.handlers.set(type, [...existing, handler]);
    return () => this.off(type, handler);
  }

  private off(type: BlogEventType, handler: BlogEventHandler) {
    const existing = this.handlers.get(type) || [];
    this.handlers.set(type, existing.filter(h => h !== handler));
  }

  async emit(event: BlogEvent) {
    const handlers = this.handlers.get(event.type) || [];
    await Promise.all(handlers.map(handler => handler(event)));
  }
}
