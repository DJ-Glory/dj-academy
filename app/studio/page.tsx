import Image from "next/image";
import type { Metadata } from "next";
import { GEAR, SOFTWARE, PRODUCTION, ALSO_TAUGHT } from "@/lib/site";
import { crumbSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "DJ Studio in Ahmedabad – Pioneer CDJ-3000X, DJM-A9 & Denon SC6000",
  description: "Train on Pioneer DJ CDJ-3000X, CDJ-3000, CDJ-2000NXS2, DJM-A9 and Denon DJ SC6000 Prime. Learn Rekordbox, Engine DJ, Serato, VirtualDJ, djay Pro, Traktor, FL Studio and Ableton.",
  alternates: { canonical: "/studio" },
};

export default function Studio() {
  return (
    <>
      <JsonLd data={crumbSchema([{ name: "Studio & Gear", path: "/studio" }])} />
      <PageHero eyebrow="World-class DJ setups" title={<>Flagship consoles. <span className="gold">Every single class.</span></>} lead="The same top-of-the-line players and mixers you find in the booths of leading clubs and festivals, at no extra cost, from your first class to your last." crumbs={[{ label: "Studio & Gear" }]} />

      <section className="section">
        <div className="wrap">
          <div className="media white" style={{ marginBottom: 40 }}>
            <Image src="/images/pioneer-cdj-3000x-djm-a9-setup.jpg" alt="Pioneer DJ CDJ-3000X pair with DJM-A9 mixer at Affection The DJ Academy" width={1752} height={858} sizes="100vw" />
            <span className="media-cap">Our flagship Pioneer DJ setup</span>
          </div>
          <div className="grid g2">
            <div className="card"><span className="tag">Pioneer DJ</span><h3>The club standard</h3><ul className="checks">{GEAR.pioneer.map((g) => <li key={g}>{g}</li>)}</ul><p style={{ marginTop: 16 }}>The setup you&apos;ll meet in most club booths. Learn to prepare USBs in Rekordbox and walk into any booth with confidence.</p></div>
            <div className="card"><span className="tag">Denon DJ</span><h3>All the latest consoles</h3><ul className="checks">{GEAR.denon.map((g) => <li key={g}>{g}</li>)}</ul><p style={{ marginTop: 16 }}>Standalone performance on Engine DJ, used in clubs and on festival stages around the world.</p></div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <div className="sec-head"><div className="eyebrow">Software you&apos;ll master</div><h2>Every pro tool, <span className="gold">one studio</span></h2><p className="lead">Library, playlists and digital performance, then edits, mashups and production.</p></div>
          <div className="grid g3">{SOFTWARE.map((s) => <div className="card" key={s.n}><h3>{s.n}</h3><p>{s.d}</p></div>)}</div>
          <h3 style={{ margin: "50px 0 20px", color: "var(--gold)" }}>Edits, mashups & production</h3>
          <div className="grid g3">{PRODUCTION.map((s) => <div className="card" key={s.n}><h3>{s.n}</h3><p>{s.d}</p></div>)}</div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="media" style={{ aspectRatio: "4/3" }}><Image src="/images/studio-one-to-one.jpg" alt="Affection The DJ Academy studio at TRP Mall, Bopal" fill sizes="(max-width: 900px) 100vw, 600px" /></div>
          <div>
            <div className="eyebrow">Free practice</div>
            <h2>Your studio, <span className="gold">between classes</span></h2>
            <p className="lead" style={{ margin: "18px 0" }}>Come in early or stay back whenever a console and the studio are free. No extra charge. This is where beatmatching by ear really clicks.</p>
            <h3 style={{ marginTop: 30, fontSize: "1.1rem", color: "var(--gold)" }}>Also taught at the studio</h3>
            <div className="chips" style={{ marginTop: 14 }}>{ALSO_TAUGHT.map((a) => <span className="chip" key={a}>{a}</span>)}</div>
            <p className="muted small" style={{ marginTop: 12 }}>Ask us for details on these programmes.</p>
          </div>
        </div>
      </section>
      <CtaBand title="See the setups in person." />
    </>
  );
}
