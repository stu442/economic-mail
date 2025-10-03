import { ResendNewsletterService } from './newsletter/resendNewsletterService.js';
import { renderEmail } from './templates/renderEmail.js';
import { TestNewsletter } from './templates/newsletter/TestNewsletter.js';

const main = async () => {
  console.log('Resend 뉴스레터 서비스가 준비되었습니다.');

  const defaultFrom = process.env.RESEND_FROM_EMAIL;

  if (!process.env.RESEND_API_KEY || !defaultFrom) {
    console.log('뉴스레터 발송을 사용하려면 RESEND_API_KEY와 RESEND_FROM_EMAIL을 설정하세요.');
    return;
  }

  if (process.env.SEND_TEST_NEWSLETTER === 'true') {
    const testRecipient = process.env.RESEND_TEST_RECIPIENT;

    if (!testRecipient) {
      console.warn(
        'SEND_TEST_NEWSLETTER가 true이지만 RESEND_TEST_RECIPIENT가 설정되지 않았습니다.',
      );
      return;
    }

    try {
      const service = new ResendNewsletterService({
        defaultFrom,
        defaultReplyTo: process.env.RESEND_REPLY_TO ?? undefined,
      });

      const template = (
        <TestNewsletter
          headline="Economic Mail 테스트 뉴스레터"
          intro="이메일 템플릿은 React Email을 이용해 작성되었습니다."
          body="템플릿은 src/templates/newsletter/TestNewsletter.tsx에서 수정할 수 있습니다."
          ctaLabel="웹사이트 방문하기"
          ctaUrl="https://example.com"
          previewText="Economic Mail 테스트 뉴스레터"
        />
      );

      const { html, text } = renderEmail(template);

      const result = await service.sendNewsletter({
        to: testRecipient,
        subject: 'Economic Mail 테스트 뉴스레터',
        html,
        text,
      });

      console.log(`뉴스레터가 정상적으로 대기열에 등록되었습니다 (id: ${result.id}).`);
    } catch (error) {
      console.error('Resend 테스트 뉴스레터 발송에 실패했습니다.', error);
      process.exitCode = 1;
    }
  } else {
    console.log(
      '테스트 뉴스레터를 보내려면 SEND_TEST_NEWSLETTER=true와 RESEND_TEST_RECIPIENT=<email>을 설정하세요.',
    );
  }
};

void main();
