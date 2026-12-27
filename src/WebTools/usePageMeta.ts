import { useEffect } from 'react';

const SITE = 'Joshua Zive';
const DEFAULT_DESCRIPTION =
  'Joshua Zive builds open source software and writes about technology, security, and personal growth.';

export function usePageMeta(title: string, description = DEFAULT_DESCRIPTION) {
  useEffect(() => {
    document.title = `${title} | ${SITE}`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
}
