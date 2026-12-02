/**
 * "Last reviewed" dates and "At a glance" boxes for the pages that give safety advice.
 * The family fills these in the Studio. Every field may be empty or missing (the Studio
 * drops empty boxes when it saves), and then nothing shows.
 */

export interface GlanceItem {
  text?: string;
  source?: string;
  sourceUrl?: string;
}

export interface Review {
  lastReviewed?: Date;
  reviewedBy: string;
  glance: GlanceItem[];
}

/** A date from the Studio ("2026-12-01"), a Date, or nothing. Anything unreadable counts as nothing. */
export function reviewDate(value: unknown): Date | undefined {
  if (value instanceof Date) return Number.isNaN(value.valueOf()) ? undefined : value;
  if (typeof value !== 'string' || !value.trim()) return undefined;
  const d = new Date(/^\d{4}-\d{2}-\d{2}$/.test(value.trim()) ? `${value.trim()}T00:00:00Z` : value);
  return Number.isNaN(d.valueOf()) ? undefined : d;
}

/** Shapes whatever the Studio saved into a Review. */
export function review(data: { lastReviewed?: unknown; reviewedBy?: unknown; glance?: unknown } | undefined): Review {
  const glance = Array.isArray(data?.glance) ? (data.glance as GlanceItem[]) : [];
  return {
    lastReviewed: reviewDate(data?.lastReviewed),
    reviewedBy: typeof data?.reviewedBy === 'string' ? data.reviewedBy.trim() : '',
    glance: glance.filter((g) => g && typeof g.text === 'string' && g.text.trim()),
  };
}

/** "December 2026". */
export const reviewMonth = (d: Date) =>
  new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
