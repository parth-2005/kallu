import { practiceName } from './practice';

const siteUrl = process.env.SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);

export const metadataBase = siteUrl ? new URL(siteUrl) : undefined;

const images = metadataBase ? [{
  url: '/images/social-preview.jpg',
  width: 1448,
  height: 1086,
  alt: 'A conversation across a table with an open career-planning notebook.',
}] : undefined;

export function pageMetadata(title, description) {
  return {
    title,
    description,
    openGraph: { title, description, siteName: practiceName, type: 'website', images },
    twitter: { title, description, card: 'summary_large_image', images },
  };
}
