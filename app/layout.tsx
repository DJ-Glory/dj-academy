import type { Metadata, Viewport } from 'next'
import { Unbounded, Manrope, Space_Mono } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'
import SmoothScroll from '@/components/SmoothScroll'
import { SITE_URL, SITE_NAME, OPEN_GRAPH_BASE, SHARE_IMAGE } from '@/lib/config'

/* ── Google Fonts ────────────────────────────────────────── */
const unbounded = Unbounded({
  subsets: ['latin'],
  weight: ['500', '700', '900'],
  variable: '--font-display',
  display: 'swap',
})
const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-body',
  display: 'swap',
})
const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-mono',
  display: 'swap',
})

/* ── Site-level metadata (pages can override) ────────────── */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: '/favicon.png',
  },
  title: {
    default: `DJ Academy in Ahmedabad | ${SITE_NAME} — Powered by DJ Glory`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Affection The DJ Academy in Ahmedabad, powered by DJ Glory. Practical DJ training for beginners and aspiring professional DJs — weddings, clubs, festivals, commercial events and music production.',
  keywords: [
    'DJ academy Ahmedabad',
    'DJ training Ahmedabad',
    'learn DJing Gujarat',
    'wedding DJ course',
    'Garba DJ training',
    'Affection DJ Academy',
    'DJ Glory',
    'beatmatching course',
    'music production Ahmedabad',
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    ...OPEN_GRAPH_BASE,
    url: SITE_URL,
    title: `${SITE_NAME} | Ahmedabad`,
    description: 'Learn DJing. Practice on real decks. Prepare for the real event floor.',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} | Ahmedabad`,
    description: 'Learn DJing. Practice on real decks. Prepare for the real event floor.',
    images: [SHARE_IMAGE.url],
  },
  alternates: { canonical: SITE_URL },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#14101F',
}

/* ── JSON-LD schema ──────────────────────────────────────── */
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: SITE_NAME,
  url: SITE_URL,
  description: 'Practical DJ training in Ahmedabad for beginners and aspiring professional DJs.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Ahmedabad',
    addressRegion: 'Gujarat',
    addressCountry: 'IN',
  },
  brand: { '@type': 'Brand', name: SITE_NAME },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${unbounded.variable} ${manrope.variable} ${spaceMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex flex-col">
        <a className="skip-link" href="#main">Skip to content</a>
        <SmoothScroll />
        <Navbar />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  )
}
