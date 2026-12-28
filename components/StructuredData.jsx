import { apkDownloadUrl, appVersion, webAppUrl } from '../lib/landingContent';
import { siteUrl } from '../lib/site';

// Tells search engines what Moniilog is. Keep it true: no ratings or reviews
// until real ones are shown on the page.
const data = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'Moniilog',
      url: `${siteUrl}/`,
      logo: `${siteUrl}/icons/monilog_icon.png`
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      name: 'Moniilog',
      url: `${siteUrl}/`,
      inLanguage: 'en',
      publisher: { '@id': `${siteUrl}/#organization` }
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${siteUrl}/#app`,
      name: 'Moniilog',
      description:
        'Free expense tracker for cash, bank and Mobile Money. Record income and expenses on WhatsApp, on Android or in the browser.',
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'Android, Web',
      url: `${siteUrl}/`,
      softwareVersion: appVersion,
      downloadUrl: `${siteUrl}${apkDownloadUrl}`,
      sameAs: webAppUrl,
      image: `${siteUrl}/og.png`,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'XAF' },
      publisher: { '@id': `${siteUrl}/#organization` }
    }
  ]
};

export default function StructuredData() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
