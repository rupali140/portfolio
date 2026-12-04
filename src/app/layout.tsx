import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/manrope';
import '@fontsource-variable/jetbrains-mono';
import './globals.css';
import { base, profile } from '@/data/profile';

const site = process.env.NEXT_PUBLIC_SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');
const description = 'Portfolio of Rupali Jat, a developer and AI enthusiast and MCA student in Indore, India. Projects in Python, Flask, JavaScript and data analytics.';

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: `${profile.name} — ${profile.title}`,
  description,
  authors: [{ name: profile.name, url: profile.github }],
  alternates: { canonical: `${base}/` },
  icons: { icon: `${base}/favicon.svg` },
  openGraph: { type: 'website', title: `${profile.name} — ${profile.title}`, description, url: `${base}/`, images: [{ url: `${base}/og.jpg`, width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { themeColor: '#07080c', colorScheme: 'dark' };

const person = { '@context': 'https://schema.org', '@type': 'Person', name: profile.name, jobTitle: profile.title, email: `mailto:${profile.email}`, address: { '@type': 'PostalAddress', addressLocality: 'Indore', addressRegion: 'Madhya Pradesh', addressCountry: 'IN' }, sameAs: [profile.github, profile.linkedin] };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <noscript><style>{'.preloader{display:none}'}</style></noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        {children}
      </body>
    </html>
  );
}
