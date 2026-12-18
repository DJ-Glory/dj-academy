import Image from "next/image";
import Link from "next/link";
import { SITE, WHY, MODULES, GENRES, ESSENTIALS, FAQ, FOUNDER, COURSE, inr, whatsappLink } from "@/lib/site";
import { CITIES } from "@/lib/cities";
import { faqSchema, courseSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import FaqList from "@/components/FaqList";
import CtaBand from "@/components/CtaBand";

export const metadata = { alternates: { canonical: "/" } };

const bars = Array.from({ length: 48 }, (_, i) => 20 + Math.round(70 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21))));

export default function Home() {
  const marquee = [...GENRES.map((g) => g.n), ...ESSENTIALS.map((e) => e.n)];
  return (
    <>
      <JsonLd data={courseSchema} />
      <JsonLd data={faqSchema(FAQ)} />

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg">
          <Image src="/images/hero-dj-stage.jpg" alt="" fill priority sizes="100vw" />
        </div>
        <div className="wrap">
          <div className="anim-in">
            <div className="pill"><span className="dot" /> Admissions open · TRP Mall, Bopal, Ahmedabad</div>
            <h1><span className="h1-kicker">DJ Course in Ahmedabad</span>Learn. Mix. <span className="gold">Perform.</span></h1>
            <p className="lead">
              Ahmedabad&apos;s one-to-one professional DJ course on world-class Pioneer DJ and Denon DJ consoles. Three months, 36 personal sessions, from your first beat to your first gig.
            </p>
            <div className="btn-row">
              <a className="btn btn-gold" href={whatsappLink()} target="_blank" rel="noopener">Book a Free Demo</a>
              <Link className="btn btn-ghost" href="/dj-course">Explore the course →</Link>
            </div>
            <div className="stats">
              <div className="stat"><b className="gold">36</b><span>One-to-one sessions</span></div>
              <div className="stat"><b className="gold">3</b><span>Months, beginner to stage-ready</span></div>
              <div className="stat"><b className="gold">Day 1</b><span>On the flagship CDJ-3000X</span></div>
              <div className="stat"><b className="gold">100+</b><span>Students trained</span></div>
            </div>
          </div>
          <div className="deck-card anim-in" style={{ animationDelay: ".2s" }} aria-hidden="true">
            <div className="deck-top"><span>Deck A · Afro House</span><b>● Live</b></div>
            <div className="wave">{bars.map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${(i % 8) * 0.09}s` }} />)}</div>
            <div className="deck-row">
              <div><small>BPM</small><strong>122.0</strong></div>
              <div><small>Key</small><strong className="gold">8A</strong></div>
              <div><small>Phrase</small><strong>16/32</strong></div>
            </div>
            <div className="jogs"><div className="jog" /><div className="xfader" /><div className="jog" style={{ animationDirection: "reverse" }} /></div>
          </div>
        </div>
      </section>

      <div className="marquee" aria-label="Genres taught">
        <div className="marquee-track">{[...marquee, ...marquee].map((g, i) => <span key={i}>{g}</span>)}</div>
      </div>

      {/* WHY */}
      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Why Affection</div>
            <h2>Built for the <span className="gold">stage</span>, not the classroom.</h2>
            <p className="lead">No shortcuts and no crash courses. DJing can&apos;t be learned in a few weeks, so we teach one complete programme, properly.</p>
          </div>
          <div className="grid g3">
            {WHY.map((w) => (
              <article className="card" key={w.n}><span className="num">{w.n}</span><h3>{w.t}</h3><p>{w.d}</p></article>
            ))}
          </div>
        </div>
      </section>

      {/* GEAR */}
      <section className="section alt">
        <div className="wrap split">
          <div>
            <div className="eyebrow">World-class DJ setups</div>
            <h2>Flagship consoles. <span className="gold">Every single class.</span></h2>
            <p className="lead" style={{ margin: "18px 0 26px" }}>You train on the same top-of-the-line players and mixers found in the booths of leading clubs and festivals, never on beginner controllers.</p>
            <div className="grid g2">
              <div className="card"><span className="tag">Pioneer DJ</span><h3>The club standard</h3><ul className="checks"><li>CDJ-3000X (flagship)</li><li>CDJ-3000</li><li>CDJ-2000NXS2</li><li>DJM-A9 mixer</li></ul></div>
              <div className="card"><span className="tag">Denon DJ</span><h3>Latest consoles</h3><ul className="checks"><li>SC6000 Prime series</li><li>Latest Denon DJ consoles</li><li>Professional mixer setup</li></ul></div>
            </div>
            <Link className="btn btn-ghost" style={{ marginTop: 26 }} href="/studio">See the studio & software →</Link>
          </div>
          <div className="media white">
            <Image src="/images/pioneer-cdj-3000x-djm-a9-setup.jpg" alt="Two Pioneer DJ CDJ-3000X players with a DJM-A9 mixer, the flagship setup at Affection The DJ Academy, Ahmedabad" width={1752} height={858} sizes="(max-width: 900px) 100vw, 600px" />
            <span className="media-cap">2 × CDJ-3000X + DJM-A9</span>
          </div>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">36 sessions · 3 months</div>
            <h2>Your learning <span className="gold">journey</span></h2>
            <p className="lead">Six modules, three level tests and a final showcase. Progress is tracked through practical drills, recorded mixes and performance assessments.</p>
          </div>
          <div className="timeline">
            {MODULES.map((m) => (
              <div className="tl" key={m.n}>
                <div className="n gold">{m.n}</div>
                <div><div className="wk">{m.weeks}</div><h3>{m.t}</h3></div>
                <p className="muted">{m.d}</p>
              </div>
            ))}
          </div>
          <Link className="btn btn-gold" style={{ marginTop: 36 }} href="/dj-course">Full course details</Link>
        </div>
      </section>

      {/* GENRES */}
      <section className="section alt">
        <div className="wrap">
          <div className="sec-head center">
            <div className="eyebrow">Genres covered</div>
            <h2>Today&apos;s sound. <span className="gold">Every event.</span></h2>
            <p className="lead">From the club floor to the wedding baraat and Navratri night, we train you for the music Gujarat actually books DJs for.</p>
          </div>
          <div className="grid g3">
            {GENRES.map((g) => (
              <div className="card" key={g.n}><span className="tag">{g.tag}</span><h3>{g.n}</h3><p>{g.d}</p><p className="small" style={{ marginTop: 10, color: "var(--gold2)" }}>Typical {g.bpm} BPM</p></div>
            ))}
          </div>
          <div className="chips" style={{ marginTop: 30, justifyContent: "center" }}>
            {ESSENTIALS.map((e) => <span className="chip" key={e.n}>{e.n}</span>)}
          </div>
        </div>
      </section>

      {/* CERT + GIGS */}
      <section className="section">
        <div className="wrap grid g2">
          <div className="card" style={{ padding: 44 }}>
            <span className="num">Your certificate</span>
            <h2 style={{ fontSize: "2.2rem", margin: "14px 0" }}>A Denon DJ certificate. <span className="gold">A global brand name.</span></h2>
            <p>Denon DJ is one of the world&apos;s leading professional DJ equipment brands, part of the US-based inMusic group. Add your certificate to your press kit, Instagram and website, and pitch to clubs, hotels and wedding planners with confidence.</p>
            <Link href="/certificate" className="btn btn-ghost" style={{ marginTop: 24 }}>How to use it →</Link>
          </div>
          <div className="card gold-card" style={{ padding: 44 }}>
            <span className="num" style={{ color: "#3d2a05" }}>Earn your fee back</span>
            <h2 style={{ fontSize: "2.2rem", margin: "14px 0" }}>Real gigs after the course.</h2>
            <p>Selected graduates get a chance to recover their course fee within 6 months through paid performances at our events and shows.</p>
            <p className="small" style={{ marginTop: 14 }}>Subject to gig availability, student selection, performance requirements and mutually agreed payment terms. Performances and fee recovery are not guaranteed.</p>
          </div>
        </div>
      </section>

      {/* FEES */}
      <section className="section alt">
        <div className="wrap">
          <div className="sec-head center">
            <div className="eyebrow">Course fee</div>
            <h2>One complete course. <span className="gold">Clear pricing.</span></h2>
            <p className="lead">Everything is included: flagship gear, free extra practice, the Student Handbook and your Denon DJ certificate.</p>
          </div>
          <div className="grid g2" style={{ maxWidth: 860, margin: "0 auto" }}>
            <div className="card" style={{ borderColor: "var(--line2)" }}>
              <span className="tag badge-best">Save ₹5,000</span>
              <span className="num">Pay upfront</span>
              <div className="price gold">{inr(COURSE.feeUpfront)}</div>
              <p>Pay the full fee at joining.</p>
            </div>
            <div className="card">
              <span className="num">3 instalments</span>
              <div className="price">{inr(COURSE.feeInstalments)}</div>
              <div className="rows">{COURSE.instalments.map((i) => <div key={i.label}><span className="muted">{i.label}</span><b>{inr(i.amount)}</b></div>)}</div>
            </div>
          </div>
          <p className="center muted small" style={{ marginTop: 22 }}>We accept {COURSE.paymentModes.join(" · ")}</p>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="section">
        <div className="wrap split rev">
          <div className="media" style={{ aspectRatio: "4/3" }}>
            <Image src="/images/dj-glory-performing.jpg" alt="DJ Glory performing live, founder of Affection The DJ Academy" fill sizes="(max-width: 900px) 100vw, 600px" />
            <span className="media-cap">Founder · DJ Glory</span>
          </div>
          <div>
            <div className="eyebrow">Powered by DJ Glory</div>
            <h2>Learn from Gujarat&apos;s <span className="gold">award-winning</span> DJ.</h2>
            <p className="lead" style={{ margin: "18px 0" }}>The academy was founded by DJ Glory ({FOUNDER.realName}), who has been playing weddings, clubs and festival stages since 2012.</p>
            <ul className="checks">{FOUNDER.credits.map((c) => <li key={c}>{c}</li>)}</ul>
            <Link className="btn btn-ghost" style={{ marginTop: 28 }} href="/about">Meet the founder →</Link>
          </div>
        </div>
      </section>

      {/* DJ LAB */}
      <section className="section alt">
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Free DJ Lab</div>
            <h2>Try DJing <span className="gold">before</span> you join.</h2>
            <p className="lead">Free tools that run in your browser. Practise the basics, test your level and prepare your sets.</p>
          </div>
          <div className="grid g4">
            {[
              { h: "/dj-simulator", t: "DJ Simulator", d: "Two decks, EQ, tempo, sync and a crossfader in your browser." },
              { h: "/dj-skill-test", t: "Skill Test", d: "Ten real DJ scenarios. Find out which level you are at." },
              { h: "/dj-tools", t: "BPM & Key Tools", d: "Pitch %, bar lengths and Camelot matches in seconds." },
              { h: "/learn", t: "Knowledge Hub", d: "Guides on beatmatching, harmonic mixing and weddings." },
            ].map((x) => (
              <Link href={x.h} className="card" key={x.h}><h3>{x.t}</h3><p>{x.d}</p><p className="small" style={{ marginTop: 14, color: "var(--gold2)" }}>Open →</p></Link>
            ))}
          </div>
        </div>
      </section>

      {/* CITIES */}
      <section className="section tight">
        <div className="wrap center">
          <div className="eyebrow">Join from anywhere in Gujarat</div>
          <h2 style={{ marginBottom: 26 }}>DJ course for <span className="gold">all of Gujarat</span></h2>
          <div className="chips" style={{ justifyContent: "center" }}>
            {CITIES.map((c) => <Link className="chip" key={c.slug} href={`/dj-course/${c.slug}`}>DJ course in {c.name}</Link>)}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="wrap">
          <div className="sec-head center">
            <div className="eyebrow">FAQ</div>
            <h2>Questions, <span className="gold">answered</span></h2>
          </div>
          <FaqList items={FAQ} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
