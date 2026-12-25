import { siteUrl } from '../lib/site';

// Update the date when the page's content changes.
export default function sitemap() {
  return ['', '/privacy', '/terms', '/data-deletion'].map((path) => ({
    url: `${siteUrl}${path || '/'}`,
    lastModified: '2026-12-25'
  }));
}
