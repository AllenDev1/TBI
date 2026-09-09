/**
 * "6 Jan 2026" / "6 January 2026" — short, unambiguous, and stable regardless
 * of the reader's locale (rendered at build time, so it never shifts on hydration).
 */
export function formatDate(iso: string, month: 'short' | 'long' = 'short') {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month, year: 'numeric' });
}
