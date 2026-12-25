import './globals.css';
import { Poppins } from 'next/font/google';
import { Analytics as VercelAnalytics } from '@vercel/analytics/react';

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'], display: 'swap' });

const title = 'Moniilog | Track your income and expenses';
const description =
  'Cash, bank and Mobile Money, all in one free app. Record your income and expenses on WhatsApp, on Android or in your browser, and see where your money goes.';

export const metadata = {
  title,
  description,
  openGraph: { title, description, url: '/', siteName: 'Moniilog', type: 'website' },
  metadataBase: new URL('https://moniilog.com'),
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
