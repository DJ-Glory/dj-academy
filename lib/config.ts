// ── Site-wide constants ───────────────────────────────────
export const SITE_URL      = 'https://djacademy.djglory.in'
export const SITE_NAME     = 'Affection The DJ Academy'
export const SITE_TAGLINE  = 'Powered by DJ Glory'
export const ACADEMY_ADDR  = 'TRP Mall, Ahmedabad, Gujarat, India'
export const MAPS_URL      = 'https://www.google.com/maps/search/?api=1&query=TRP+Mall+Ahmedabad'
export const MAPS_EMBED_URL = 'https://maps.google.com/maps?q=TRP+Mall,+Ahmedabad,+Gujarat&hl=en&z=15&output=embed'
export const DJGLORY_URL   = 'https://www.djglory.in/'

// Academy WhatsApp and phone, in international format without "+" (e.g. 919033566514).
// Override per environment with NEXT_PUBLIC_ACADEMY_WHATSAPP / NEXT_PUBLIC_ACADEMY_PHONE.
const ACADEMY_NUM_DEFAULT  = '919033566514'
export const WHATSAPP_NUM  = process.env.NEXT_PUBLIC_ACADEMY_WHATSAPP || ACADEMY_NUM_DEFAULT
export const PHONE_NUM     = process.env.NEXT_PUBLIC_ACADEMY_PHONE     || ACADEMY_NUM_DEFAULT

/** wa.me link that opens a chat with the academy, pre-filled with `text`. */
export function whatsappLink(text: string) {
  return `https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(text)}`
}

// Share image (1200×630 JPEG) for links on WhatsApp, Facebook, X, etc.
export const SHARE_IMAGE = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: `${SITE_NAME}, Ahmedabad. ${SITE_TAGLINE}`,
}

// A page-level `openGraph` replaces the layout's entirely (shallow merge), image
// included, so every page spreads this base into its own `openGraph`.
export const OPEN_GRAPH_BASE = {
  type: 'website' as const,
  locale: 'en_IN',
  siteName: SITE_NAME,
  images: [SHARE_IMAGE],
}
