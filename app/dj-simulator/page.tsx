import type { Metadata } from "next";
import Link from "next/link";
import Simulator from "./Simulator";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free Online DJ Simulator – Practise Beatmatching in Your Browser",
  description: "Free browser DJ simulator by Affection The DJ Academy, Ahmedabad. Two decks, tempo, sync, nudge, 3-band EQ, channel faders and crossfader, with a live beat-alignment meter. No equipment needed.",
  alternates: { canonical: "/dj-simulator" },
};

const app = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Affection DJ Simulator",
  url: `${SITE.url}/dj-simulator`,
  applicationCategory: "MusicApplication",
  operatingSystem: "Any (web browser)",
  offers: { "@type": "Offer", price: 0, priceCurrency: "INR" },
  provider: { "@id": `${SITE.url}/#academy` },
};

export default function Page() {
  return (
    <>
      <JsonLd data={app} />
      <PageHero eyebrow="Free DJ Lab" title={<>DJ <span className="gold">Simulator</span></>} lead="Practise the basics with two decks and a mixer, right in your browser. Every beat is generated live, so no downloads are needed. Headphones recommended." crumbs={[{ label: "DJ Simulator" }]} />
      <section className="section tight">
        <div className="wrap">
          <Simulator />
          <div className="grid g3" style={{ marginTop: 30 }}>
            <div className="card"><span className="num">Drill 1</span><h3>Beatmatch</h3><p>Play Deck A, then Deck B. Move B&apos;s tempo until the BPMs match, then nudge until the alignment meter turns green. Try it without Sync first.</p></div>
            <div className="card"><span className="num">Drill 2</span><h3>Bass swap</h3><p>Bring B in with its Low EQ fully down. On a new phrase (bar 1, 17 or 33), lower A&apos;s Low and raise B&apos;s together.</p></div>
            <div className="card"><span className="num">Drill 3</span><h3>Mix in key</h3><p>Sunset Ritual (8A) to Bopal Nights (9A) or Dil Ki Dhun (7A) are safe Camelot moves. Check any pair in <Link href="/dj-tools" style={{ color: "var(--gold2)" }}>DJ Tools</Link>.</p></div>
          </div>
          <p className="muted small" style={{ marginTop: 20 }}>A browser simulator teaches the ideas. Real jog wheels, real CDJ-3000X screens and a real sound system teach your hands. Feel the difference in a free demo.</p>
        </div>
      </section>
      <CtaBand title="Ready for real decks?" text="Book a free demo and play our flagship Pioneer DJ CDJ-3000X and DJM-A9 setup at the Bopal studio." />
    </>
  );
}
