import {
  Body,
  Button,
  Container,
  Head,
  Html,
  Preview,
  Section,
  Text,
} from '@react-email/components';
import type { CSSProperties } from 'react';

export interface TestNewsletterProps {
  headline: string;
  intro: string;
  body: string;
  ctaLabel?: string;
  ctaUrl?: string;
  footerNote?: string;
  previewText?: string;
}

export const TestNewsletter = ({
  headline,
  intro,
  body,
  ctaLabel = 'Read more',
  ctaUrl,
  footerNote = 'Economic Mail — stay informed.',
  previewText,
}: TestNewsletterProps) => (
  <Html>
    <Head />
    <Preview>{previewText ?? headline}</Preview>
    <Body style={styles.body}>
      <Container style={styles.container}>
        <Section style={styles.heroSection}>
          <Text style={styles.headline}>{headline}</Text>
          <Text style={styles.paragraph}>{intro}</Text>
        </Section>

        <Section>
          <Text style={styles.paragraph}>{body}</Text>
          {ctaUrl ? (
            <Button href={ctaUrl} style={styles.button}>
              {ctaLabel}
            </Button>
          ) : null}
        </Section>

        <Section style={styles.footer}>
          <Text style={styles.footerText}>{footerNote}</Text>
        </Section>
      </Container>
    </Body>
  </Html>
);

const styles: Record<string, CSSProperties> = {
  body: {
    backgroundColor: '#f5f5f5',
    fontFamily: 'Pretendard, sans-serif',
    color: '#1f2937',
    padding: '24px 0',
  },
  container: {
    backgroundColor: '#ffffff',
    margin: '0 auto',
    padding: '32px 24px',
    borderRadius: '12px',
    maxWidth: '600px',
    border: '1px solid #e5e7eb',
  },
  heroSection: {
    marginBottom: '24px',
  },
  headline: {
    fontSize: '24px',
    fontWeight: 700,
    marginBottom: '12px',
  },
  paragraph: {
    fontSize: '16px',
    lineHeight: '24px',
    margin: '0 0 16px',
  },
  button: {
    display: 'inline-block',
    padding: '14px 24px',
    borderRadius: '9999px',
    backgroundColor: '#2563eb',
    color: '#ffffff',
    fontSize: '16px',
    fontWeight: 600,
    textDecoration: 'none',
  },
  footer: {
    marginTop: '32px',
    borderTop: '1px solid #e5e7eb',
    paddingTop: '16px',
  },
  footerText: {
    fontSize: '12px',
    color: '#6b7280',
    margin: 0,
  },
};

export default TestNewsletter;
