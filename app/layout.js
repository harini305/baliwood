import { Gloock, Outfit } from 'next/font/google';
import './globals.css';

// Two families only. Gloock stands in for the brand's display face, The Seasons (the live site
// loads it from Fontspring DEMO files, which are not licensed for the web; the logo itself is a
// monogram with no lettering). Outfit stands in for Gotham, the body face.
const display = Gloock({ subsets: ['latin'], weight: '400', variable: '--font-display', display: 'swap' });
const body = Outfit({ subsets: ['latin'], weight: ['300', '400', '500'], variable: '--font-body', display: 'swap' });

const title = 'Baliwood Bingin | Adults-Only Boutique Resort in Uluwatu';
const description = 'In the heart of Bingin, Uluwatu, 5 minutes from the beach. Pool, rooftop yoga shala, spa and rooms with terrace, balcony or plunge pool.';

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3263'),
  title,
  description,
  openGraph: {
    title, description, siteName: 'Baliwood Bingin', type: 'website', locale: 'en_US',
    images: [{ url: '/images/hero-courtyard-1440.webp', width: 1440, height: 960 }],
  },
};

export const viewport = { themeColor: '#1D3F3A' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Resort',
  name: 'Baliwood Bingin',
  telephone: '+62 811 3851 5550',
  email: 'stay@baliwoodbingin.com',
  address: { '@type': 'PostalAddress', streetAddress: 'Bingin, Jl. Ancak Sari No.2, Pecatu, Kec. Kuta Sel.', addressLocality: 'Kabupaten Badung', addressRegion: 'Bali', postalCode: '80361', addressCountry: 'ID' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        {/* Before first paint: lets the CSS hide the hero copy that Motion.js reveals on load. */}
        <script dangerouslySetInnerHTML={{ __html: "if(matchMedia('(prefers-reduced-motion: no-preference)').matches)document.documentElement.classList.add('motion-ok')" }} />
      </head>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
