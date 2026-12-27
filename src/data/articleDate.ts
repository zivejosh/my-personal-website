/**
 * Parses a frontmatter date. Accepts "June 18th 2026", "June 18, 2026" and
 * "2026-06-18" (which the YAML parser may already have turned into a Date).
 * Returns 0 when there is no usable date, so those articles sort last.
 */
export function parseArticleDate(value: unknown): number {
  if (value instanceof Date) return value.getTime() || 0;
  if (typeof value !== 'string') return 0;

  const text = value.trim().replace(/(\d)(st|nd|rd|th)\b/i, '$1');
  // ISO dates are already UTC; anchor written-out dates to UTC too.
  const isIso = /^\d{4}-\d{2}-\d{2}/.test(text);
  return Date.parse(isIso ? text : `${text} UTC`) || 0;
}

export function formatArticleDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
