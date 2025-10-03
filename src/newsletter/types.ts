import type { Tag } from 'resend';

export interface NewsletterSendParams {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  replyTo?: string | string[];
  tags?: Tag[];
  headers?: Record<string, string>;
  scheduledAt?: string;
  from?: string;
}

export interface ResendNewsletterServiceOptions {
  defaultFrom: string;
  defaultReplyTo?: string | string[];
}
