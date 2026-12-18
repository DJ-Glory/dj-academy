import { SITE, COURSE, FOUNDER } from "./site";

export const orgSchema = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "LocalBusiness"],
  "@id": `${SITE.url}/#academy`,
  name: SITE.name,
  alternateName: "Affection DJ Academy",
  url: SITE.url,
  logo: `${SITE.url}/images/logo-affection.png`,
  image: `${SITE.url}/og-image.jpg`,
  description: SITE.description,
  telephone: SITE.phones[0].tel,
  email: SITE.email,
  priceRange: "₹45,000 – ₹50,000",
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.region,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.country,
  },
  areaServed: [{ "@type": "State", name: "Gujarat" }, { "@type": "City", name: "Ahmedabad" }],
  founder: { "@type": "Person", name: "Dipak Upadhyay", alternateName: FOUNDER.name, url: FOUNDER.site },
  sameAs: [SITE.instagram, FOUNDER.site],
};

export const courseSchema = {
  "@context": "https://schema.org",
  "@type": "Course",
  "@id": `${SITE.url}/dj-course#course`,
  name: "Professional DJ Course (3 Months, One-to-One)",
  description:
    "A complete 3-month, 36-session one-to-one DJ course on Pioneer DJ CDJ-3000X, DJM-A9 and Denon DJ SC6000 Prime, from first beat to first gig, with a Denon DJ certificate on completion.",
  provider: { "@id": `${SITE.url}/#academy` },
  inLanguage: "en",
  educationalCredentialAwarded: "Denon DJ certificate",
  timeRequired: "P3M",
  offers: [
    { "@type": "Offer", category: "Paid", price: COURSE.feeUpfront, priceCurrency: "INR", description: "Full fee paid at joining" },
    { "@type": "Offer", category: "Paid", price: COURSE.feeInstalments, priceCurrency: "INR", description: "Three instalments" },
  ],
  hasCourseInstance: {
    "@type": "CourseInstance",
    courseMode: "Onsite",
    location: { "@type": "Place", name: SITE.name, address: SITE.address.full },
  },
};

export const faqSchema = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const crumbSchema = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: SITE.url + it.path })),
});
