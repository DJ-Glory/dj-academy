import type { Metadata, Viewport } from "next";
import "@fontsource/oswald/400.css";
import "@fontsource/oswald/500.css";
import "@fontsource/oswald/600.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import { orgSchema } from "@/lib/schema";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "DJ Course in Ahmedabad | Affection The DJ Academy by DJ Glory",
    template: "%s | Affection The DJ Academy",
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: "DJ Glory", url: "https://djglory.in" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    title: "DJ Course in Ahmedabad | Affection The DJ Academy",
    description: SITE.description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Affection The DJ Academy, Ahmedabad: DJ course on Pioneer DJ CDJ-3000X" }],
  },
  twitter: { card: "summary_large_image", title: "DJ Course in Ahmedabad | Affection The DJ Academy", description: SITE.description, images: ["/og-image.jpg"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  category: "education",
};

export const viewport: Viewport = { themeColor: "#07080d", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <JsonLd data={orgSchema} />
      </body>
    </html>
  );
}
