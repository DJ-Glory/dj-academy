import type { Metadata } from "next";
import { crumbSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Denon DJ Certified DJ Course in Ahmedabad",
  description: "Complete the Affection The DJ Academy course and receive a Denon DJ certificate. Learn what Denon DJ is and how to use your certificate for bookings, press kits and social media.",
  alternates: { canonical: "/certificate" },
};

const uses = [
  { n: "01", k: "Press kit", t: "Show proof of training", d: "Add it to your DJ press kit, portfolio and résumé." },
  { n: "02", k: "Social", t: "Build trust online", d: "Feature it on Instagram, LinkedIn and your website bio." },
  { n: "03", k: "Bookings", t: "Pitch with confidence", d: "Share it with clubs, hotels, event companies and wedding planners, in India or abroad." },
  { n: "04", k: "Any booth", t: "Play anywhere", d: "Trained on both Denon DJ and Pioneer DJ, you're ready for the booths used worldwide." },
];

export default function Certificate() {
  return (
    <>
      <JsonLd data={crumbSchema([{ name: "Denon DJ Certificate", path: "/certificate" }])} />
      <PageHero eyebrow="Your certificate" title={<>A Denon DJ certificate. <span className="gold">A global brand name.</span></>} lead="Every student who completes the course receives a Denon DJ certificate." crumbs={[{ label: "Certificate" }]} />
      <section className="section">
        <div className="wrap split">
          <div style={{ display: "grid", placeItems: "center" }}>
            <div style={{ width: 300, height: 300, borderRadius: "50%", border: "2px solid var(--gold)", display: "grid", placeItems: "center", textAlign: "center", boxShadow: "0 0 0 14px rgba(233,180,60,.06), 0 0 80px rgba(233,180,60,.15)" }}>
              <div><div className="eyebrow" style={{ margin: 0 }}>Certified</div><div className="head gold" style={{ fontSize: "2.8rem" }}>Denon DJ</div><div className="muted small head" style={{ letterSpacing: ".2em" }}>On completion</div></div>
            </div>
          </div>
          <div className="prose">
            <h2 style={{ marginTop: 0 }}>What is Denon DJ?</h2>
            <p>Denon DJ is one of the world&apos;s leading professional DJ equipment brands and part of the US-based inMusic group. Its Prime series players and mixers, like the SC6000 Prime, are used in clubs and on festival stages around the world, and by well-known international DJs.</p>
            <p>Our founder DJ Glory is the Denon DJ brand face for Gujarat and Rajasthan, and the academy studio has the latest Denon DJ consoles in-house.</p>
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap">
          <div className="sec-head"><div className="eyebrow">How to use your certificate</div><h2>Make it <span className="gold">work for you</span></h2></div>
          <div className="grid g4">{uses.map((u) => <div className="card" key={u.n}><span className="num">{u.n} · {u.k}</span><h3>{u.t}</h3><p>{u.d}</p></div>)}</div>
          <p className="muted small" style={{ marginTop: 24 }}>The certificate shows your professional training. Bookings always depend on your skills and your mixes.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
