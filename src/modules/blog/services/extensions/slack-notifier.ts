import { BlogPost } from '../../types';

/**
 * A pluggable Slack Notifier extension for the blog module.
 * Demonstrates how to use the 'afterPublish' lifecycle hook.
 */
export class SlackNotifier {
  private webhookUrl: string;

  constructor(webhookUrl?: string) {
    this.webhookUrl = webhookUrl || process.env.SLACK_WEBHOOK_URL || '';
  }

  /**
   * Formats and sends a notification to Slack.
   * Can be plugged directly into BlogConfig.hooks.afterPublish
   */
  async notify(post: BlogPost): Promise<void> {
    if (!this.webhookUrl) {
      console.warn('SlackNotifier: No webhook URL provided. Skipping notification.');
      return;
    }

    const payload = {
      text: `🚀 *New Blog Post Published!*`,
      attachments: [
        {
          title: post.title,
          title_link: `${process.env.NEXT_PUBLIC_APP_URL}/blog/${post.slug}`,
          text: post.excerpt || 'Read the full story on our blog.',
          color: '#36a64f',
          fields: [
            {
              title: 'Author',
              value: post.authorId.toString(),
              short: true
            },
            {
              title: 'Status',
              value: 'Published',
              short: true
            }
          ],
          image_url: post.coverImage,
          footer: 'Blog Engine'
        }
      ]
    };

    try {
      const response = await fetch(this.webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`Slack API error: ${response.statusText}`);
      }

      console.log(`✅ Slack notification sent for: ${post.title}`);
    } catch (error) {
      console.error('❌ Failed to send Slack notification:', error);
    }
  }
}
