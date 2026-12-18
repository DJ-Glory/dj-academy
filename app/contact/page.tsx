import type { Metadata } from "next";
import { SITE, whatsappLink } from "@/lib/site";
import { crumbSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import DemoForm from "./DemoForm";

export const metadata: Metadata = {
  title: "Contact & Free Demo – DJ Academy at TRP Mall, Bopal",
  description: "Visit Affection The DJ Academy at 4044, TRP Mall, BRTS Road, Bopal, Ahmedabad 380058. Call +91 84607 16151 or WhatsApp to book a free DJ demo session.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <JsonLd data={crumbSchema([{ name: "Contact", path: "/contact" }])} />
      <PageHero eyebrow="Admissions & enquiries" title={<>Your next chapter <span className="gold">starts here.</span></>} lead="Visit the studio, see the setups and talk to us about your goals. Seats are limited because every class is one-to-one." crumbs={[{ label: "Contact" }]} />
      <section className="section">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <div className="card" style={{ marginBottom: 20 }}>
              <span className="num">Studio</span>
              <h3>{SITE.name}</h3>
              <address style={{ fontStyle: "normal" }} className="muted">{SITE.address.full}</address>
              <p className="muted small" style={{ marginTop: 8 }}>{SITE.hours}</p>
            </div>
            <div className="grid g2">
              <div className="card"><span className="num">Call</span>{SITE.phones.map((p) => <p key={p.tel}><a href={`tel:${p.tel}`} style={{ color: "var(--text)", fontWeight: 600 }}>{p.display}</a></p>)}</div>
              <div className="card"><span className="num">WhatsApp</span><p><a href={whatsappLink()} target="_blank" rel="noopener" style={{ color: "var(--text)", fontWeight: 600 }}>Chat now →</a></p><p><a href={SITE.instagram} target="_blank" rel="noopener">{SITE.instagramHandle}</a></p></div>
            </div>
            <div className="media" style={{ marginTop: 20, aspectRatio: "4/3" }}>
              <iframe title="Map to Affection The DJ Academy, TRP Mall, Bopal" src={`https://maps.google.com/maps?q=${encodeURIComponent(SITE.mapsQuery)}&output=embed`} style={{ border: 0, width: "100%", height: "100%" }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
          <DemoForm />
        </div>
      </section>
    </>
  );
}
