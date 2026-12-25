import { siteUrl } from '../lib/site';

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/downloads/' },
    sitemap: `${siteUrl}/sitemap.xml`
  };
}
