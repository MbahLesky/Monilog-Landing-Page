import './globals.css';
import { Poppins } from 'next/font/google';
import { siteUrl } from '../lib/site';
import { Analytics as VercelAnalytics } from '@vercel/analytics/react';

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'], display: 'swap' });

const title = 'Moniilog | Free expense tracker for cash, bank and Mobile Money';
const description =
  'Track your income and expenses in one free app. Send a WhatsApp message, a voice note or a receipt, or use the Android and web apps, and see where your money goes.';

export const metadata = {
  title: { default: title, template: '%s | Moniilog' },
  description,
  applicationName: 'Moniilog',
  metadataBase: new URL(siteUrl),
  openGraph: {
    title,
    description,
    siteName: 'Moniilog',
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Moniilog. Track your income and expenses.' }]
  },
  twitter: { card: 'summary_large_image' },
  icons: [
    {
      rel: 'icon',
      url: '/icons/monilog_icon.png',
      type: 'image/png'
    }
  ]
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.className}>
      <body>
        <VercelAnalytics />
        {children}
      </body>
    </html>
  );
}
