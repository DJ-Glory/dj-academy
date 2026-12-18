import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { MODULES, LEVELS, GENRES, ESSENTIALS, FAQ, COURSE, inr, whatsappLink } from "@/lib/site";
import { CITIES } from "@/lib/cities";
import { courseSchema, crumbSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import FaqList from "@/components/FaqList";

export const metadata: Metadata = {
  title: "Professional DJ Course in Ahmedabad – 3 Months, One-to-One",
  description: "Complete 3-month DJ course in Ahmedabad: 36 one-to-one sessions on Pioneer DJ CDJ-3000X & Denon DJ SC6000 Prime. Beatmatching, harmonic mixing, weddings, Garba, clubs. Denon DJ certificate.",
  alternates: { canonical: "/dj-course" },
};

const weekly = [
  { t: "3 sessions a week", d: "One-to-one classes with your mentor at the Bopal studio." },
  { t: "4–6 hours of practice", d: "Short 30–60 minute blocks, free on the academy decks when a console is available." },
  { t: "1 recorded mix", d: "Record a 10-minute mix every week and review it. Your own recording is your best teacher." },
  { t: "10 new tracks", d: "Grow your library weekly: tagged, cued and beat-gridded." },
];

export default function Course() {
  return (
    <>
      <JsonLd data={courseSchema} />
      <JsonLd data={crumbSchema([{ name: "DJ Course", path: "/dj-course" }])} />
      <PageHero
        eyebrow="Professional DJ Course · Ahmedabad"
        title={<>One complete course. <span className="gold">Beginner to stage-ready.</span></>}
        lead="3 months, 36 one-to-one sessions on Pioneer DJ and Denon DJ flagship consoles. Every chapter has theory, drills, a pass test and a recorded mix, so you always know exactly where you stand."
        crumbs={[{ label: "DJ Course" }]}
      >
        <div className="btn-row">
          <a className="btn btn-gold" href={whatsappLink("Hi! I want details about the 3-month DJ course and a free demo.")} target="_blank" rel="noopener">Book a Free Demo</a>
          <Link className="btn btn-ghost" href="/fees">Fee: {inr(COURSE.feeUpfront)} upfront</Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <div className="sec-head"><div className="eyebrow">The curriculum</div><h2>Six modules. <span className="gold">No shortcuts.</span></h2></div>
          <div className="grid g3">
            {MODULES.map((m) => (
              <article className="card" key={m.n}>
                <span className="num">{m.n} · {m.weeks}</span>
                <h3>{m.t}</h3>
                <p>{m.d}</p>
                <ul className="checks">{m.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <div className="sec-head"><div className="eyebrow">How progress is measured</div><h2>Three level tests and a <span className="gold">final showcase</span></h2><p className="lead">Each step builds on the one before. You don&apos;t move up until you pass the test for your current step, and your mentor signs it off.</p></div>
          <div className="grid g4">
            {LEVELS.map((l) => (
              <div className="card" key={l.l}><span className="tag">{l.l}</span><p className="small" style={{ marginTop: 14, color: "var(--gold2)" }}>{l.w}</p><h3>{l.t}</h3><p>{l.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <div className="eyebrow">Your weekly routine</div>
            <h2>What makes the <span className="gold">3 months work</span></h2>
            <p className="lead" style={{ margin: "18px 0" }}>DJing is a skill like cricket or tabla: short, regular practice beats one long weekend session. Every student gets the Affection Student Handbook, with one chapter for each stage of the course.</p>
            <div className="grid g2" style={{ marginTop: 24 }}>
              {weekly.map((w) => <div className="card" key={w.t} style={{ padding: 22 }}><h3 style={{ fontSize: "1.15rem" }}>{w.t}</h3><p>{w.d}</p></div>)}
            </div>
          </div>
          <div className="media" style={{ aspectRatio: "1/1" }}>
            <Image src="/images/studio-one-to-one.jpg" alt="One-to-one DJ class on Pioneer DJ CDJ-3000X at Affection The DJ Academy, Bopal, Ahmedabad" fill sizes="(max-width: 900px) 100vw, 600px" />
            <span className="media-cap">One-to-one · Bopal studio</span>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <div className="sec-head"><div className="eyebrow">What you&apos;ll be able to do</div><h2>Skills you leave with</h2></div>
          <div className="grid g3">
            {[
              ["Mix by ear", "Beatmatch without Sync, hold a 32-bar blend and fix drifting Bollywood tempos."],
              ["Mix in key", "Use the Camelot Wheel and 10 transition techniques, from bass swaps to echo-outs and mashups."],
              ["Read any crowd", "Plan energy curves, handle requests and move a floor from Bollywood to house."],
              ["Run a wedding", "Baraat, varmala, couple entry, sangeet, cocktails, dance floor and the final dance."],
              ["Play any booth", "Confident on both Pioneer DJ and Denon DJ, plus Rekordbox, Engine DJ, Serato and more."],
              ["Get booked", "Track edits, press kit, branding, pricing, written quotes and professional conduct."],
            ].map(([t, d]) => <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sec-head"><div className="eyebrow">Genres</div><h2>Every genre <span className="gold">that gets booked</span></h2></div>
          <div className="chips">{[...GENRES.map((g) => g.n), ...ESSENTIALS.map((e) => e.n)].map((g) => <span className="chip" key={g}>{g}</span>)}</div>
          <p className="muted" style={{ marginTop: 18 }}>And many more, taught step by step to your goals.</p>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <div className="sec-head center"><div className="eyebrow">Before you choose any academy</div><h2>Five questions <span className="gold">worth asking</span></h2><p className="lead">Compare any DJ course in Gujarat with these, then come and see ours in person.</p></div>
          <div className="tbl-wrap" style={{ maxWidth: 900, margin: "0 auto" }}>
            <table className="tbl">
              <thead><tr><th>Ask this</th><th>Our answer</th></tr></thead>
              <tbody>
                <tr><td>Will I train on club-standard gear from day one?</td><td>Yes: CDJ-3000X, DJM-A9 and SC6000 Prime in every class.</td></tr>
                <tr><td>Is every class one-to-one?</td><td>Yes, all 36 sessions.</td></tr>
                <tr><td>Can I practise outside class time?</td><td>Yes, free, whenever a console and the studio are available.</td></tr>
                <tr><td>Is the fee clear, with nothing hidden?</td><td>{inr(COURSE.feeUpfront)} upfront or {inr(COURSE.feeInstalments)} in 3 instalments, all-inclusive.</td></tr>
                <tr><td>Is there a path to real gigs?</td><td>A chance to play paid sets at our events (not guaranteed; subject to selection).</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <h2 style={{ fontSize: "1.6rem", marginBottom: 18 }}>DJ course near you</h2>
          <div className="chips">{CITIES.map((c) => <Link className="chip" key={c.slug} href={`/dj-course/${c.slug}`}>DJ course for {c.name} students</Link>)}</div>
        </div>
      </section>

      <section className="section"><div className="wrap"><div className="sec-head center"><h2>Course <span className="gold">FAQ</span></h2></div><FaqList items={FAQ.slice(0, 6)} /></div></section>
      <CtaBand />
    </>
  );
}
