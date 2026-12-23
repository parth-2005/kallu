import FontLicenses from './font-licenses';
import { practiceName } from './practice';
import './globals.css';

export const metadata = {
  title: `${practiceName} | Career Guidance & Personal Growth`,
  description: 'Career guidance, personal growth, and support for families and schools.',
  robots: { index: false, follow: false },
};

export const viewport = {
  themeColor: '#F8F5ED',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <FontLicenses />
      </body>
    </html>
  );
}
