import Script from 'next/script';
import FontLicenses from './font-licenses';
import { SiteFooter, SiteHeader } from './site-chrome';
import { metadataBase, pageMetadata } from './page-metadata';
import { practiceName } from './practice';
import './globals.css';

export const metadata = {
  ...pageMetadata(
    `${practiceName} | Career Guidance & Personal Growth`,
    'Career guidance, personal growth, and support for families and schools.',
  ),
  metadataBase,
  robots: { index: false, follow: false },
};

export const viewport = {
  themeColor: '#F8F5ED',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" id="top">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
        <FontLicenses />
        <Script src="/scripts/mobile-navigation.js" />
      </body>
    </html>
  );
}
