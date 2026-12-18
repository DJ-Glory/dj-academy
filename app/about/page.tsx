import Image from "next/image";
import type { Metadata } from "next";
import { FOUNDER } from "@/lib/site";
import { crumbSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "About – Founded by DJ Glory, Number 1 DJ Gujarat",
  description: "Affection The DJ Academy was founded by DJ Glory (Dipak Upadhyay): performing since 2012, official T-Series remixer, Denon DJ brand face for Gujarat & Rajasthan, Number 1 DJ Gujarat 2024–2026.",
  alternates: { canonical: "/about" },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Dipak Upadhyay",
  alternateName: "DJ Glory",
  jobTitle: "DJ, VDJ and music producer",
  url: FOUNDER.site,
  sameAs: [FOUNDER.site, FOUNDER.instagram, FOUNDER.facebook],
  address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressRegion: "Gujarat", addressCountry: "IN" },
};

export default function About() {
  return (
    <>
      <JsonLd data={person} />
      <JsonLd data={crumbSchema([{ name: "About", path: "/about" }])} />
      <PageHero eyebrow="Powered by DJ Glory" title={<>Taught by people who <span className="gold">play every weekend.</span></>} lead="Affection The DJ Academy was founded by DJ Glory to train the next generation of complete DJs: technically sharp, crowd-smart and booking-ready." crumbs={[{ label: "About" }]} />
      <section className="section">
        <div className="wrap split">
          <div className="media" style={{ aspectRatio: "4/5" }}><Image src="/images/dj-glory-performing.jpg" alt="DJ Glory (Dipak Upadhyay), founder of Affection The DJ Academy, performing live" fill sizes="(max-width: 900px) 100vw, 560px" /></div>
          <div>
            <div className="eyebrow">The founder</div>
            <h2>DJ Glory <span className="muted" style={{ fontSize: "0.5em" }}>({FOUNDER.realName})</span></h2>
            <p className="lead" style={{ margin: "18px 0" }}>A professional DJ, VDJ and music producer from Ahmedabad, performing since 2012 at weddings, clubs and events across India and abroad.</p>
            <ul className="checks">{FOUNDER.credits.map((c) => <li key={c}>{c}</li>)}</ul>
            <div className="btn-row" style={{ marginTop: 28 }}>
              <a className="btn btn-ghost" href={FOUNDER.site} target="_blank" rel="noopener">djglory.in →</a>
              <a className="btn btn-ghost" href={FOUNDER.instagram} target="_blank" rel="noopener">@djgloryindia</a>
            </div>
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap">
          <div className="sec-head"><div className="eyebrow">Our approach</div><h2>What we <span className="gold">believe</span></h2></div>
          <div className="grid g3">
            <div className="card"><h3>No short courses</h3><p>DJing can&apos;t be learned in a few weeks. We teach one complete programme, and do it properly.</p></div>
            <div className="card"><h3>Real gear, real gigs</h3><p>Flagship consoles from day one, and a chance to play paid sets at our events after the course.</p></div>
            <div className="card"><h3>Honest promises</h3><p>We make you booking-ready. Bookings always depend on your skills and mixes, and we say so.</p></div>
          </div>
          <p className="lead" style={{ marginTop: 40 }}>100+ students trained, and counting.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
