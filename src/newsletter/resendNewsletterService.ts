import 'dotenv/config';
import { Resend, type CreateEmailResponseSuccess } from 'resend';
import type { NewsletterSendParams, ResendNewsletterServiceOptions } from './types.js';

export class ResendNewsletterService {
  private readonly resend: Resend;
  private readonly defaultFrom: string;
  private readonly defaultReplyTo?: string | string[];

  constructor(options: ResendNewsletterServiceOptions) {
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      throw new Error('Resend API 키가 없습니다. RESEND_API_KEY를 설정해주세요.');
    }

    if (!options.defaultFrom) {
      throw new Error('뉴스레터를 발송하려면 defaultFrom 값을 제공해야 합니다.');
    }

    this.resend = new Resend(apiKey);
    this.defaultFrom = options.defaultFrom;
    this.defaultReplyTo = options.defaultReplyTo;
  }

  async sendNewsletter(params: NewsletterSendParams): Promise<CreateEmailResponseSuccess> {
    const recipients = Array.isArray(params.to) ? params.to : [params.to];

    if (recipients.length === 0) {
      throw new Error('최소 한 명 이상의 수신자 이메일 주소가 필요합니다.');
    }

    const payload = {
      from: params.from ?? this.defaultFrom,
      to: recipients,
      subject: params.subject,
      html: params.html,
      text: params.text,
      replyTo: params.replyTo ?? this.defaultReplyTo,
      tags: params.tags,
      headers: params.headers,
      scheduledAt: params.scheduledAt,
    } as const;

    const { data, error } = await this.resend.emails.send(payload);

    if (error) {
      throw new Error(
        `Resend로 뉴스레터 발송에 실패했습니다: ${error.message ?? '알 수 없는 오류'}`,
        {
          cause: error,
        },
      );
    }

    if (!data) {
      throw new Error('Resend가 뉴스레터 발송 중 비어 있는 응답을 반환했습니다.');
    }

    return data;
  }
}
