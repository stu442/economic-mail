import { render } from '@react-email/render';
import type { ReactElement } from 'react';

export interface RenderedEmail {
  html: string;
  text: string;
}

export const renderEmail = (component: ReactElement): RenderedEmail => {
  const html = render(component);
  const text = render(component, { plainText: true });

  return { html, text };
};
