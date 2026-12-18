import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CITIES, getCity } from "@/lib/cities";
import { SITE, COURSE, WHY, inr, whatsappLink } from "@/lib/site";
import { crumbSchema, faqSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import FaqList from "@/components/FaqList";

type P = { params: Promise<{ city: string }> };

export function generateStaticParams() {
  return CITIES.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const c = getCity((await params).city);
  if (!c) return {};
  const home = c.slug === "ahmedabad";
  return {
    title: home ? "DJ Classes in Ahmedabad – Bopal, SG Highway & All Areas" : `DJ Course for ${c.name} Students – Train in Ahmedabad`,
    description: home
      ? "One-to-one DJ classes in Ahmedabad at TRP Mall, Bopal. 3 months, 36 sessions on CDJ-3000X & SC6000 Prime. Easy to reach from SG Highway, Shela, Satellite, Thaltej and more."
      : `Learning DJing from ${c.name}? Join Affection The DJ Academy's 3-month, one-to-one DJ course in Ahmedabad (${c.distance.toLowerCase()} away), with flexible scheduling and a Denon DJ certificate.`,
    alternates: { canonical: `/dj-course/${c.slug}` },
  };
}

export default async function CityPage({ params }: P) {
  const c = getCity((await params).city);
  if (!c) notFound();
  const home = c.slug === "ahmedabad";
  const faqs = [
    { q: `Where do classes take place for ${c.name} students?`, a: `All classes are held at our studio: ${SITE.address.full}.${home ? "" : ` From ${c.name} it is ${c.distance.toLowerCase()}.`}` },
    { q: "How are sessions scheduled?", a: `Every one of the 36 sessions is one-to-one, so we plan your timetable with you. ${c.tip}` },
    { q: "What does the course cost?", a: `${inr(COURSE.feeUpfront)} paid upfront, or ${inr(COURSE.feeInstalments)} in three instalments (₹20,000 / ₹15,000 / ₹15,000). The fee is the same for every student.` },
  ];
  return (
    <>
      <JsonLd data={crumbSchema([{ name: "DJ Course", path: "/dj-course" }, { name: c.name, path: `/dj-course/${c.slug}` }])} />
      <JsonLd data={faqSchema(faqs)} />
      <PageHero
        eyebrow={home ? "DJ classes in Ahmedabad" : `For DJs from ${c.name}`}
        title={home ? <>DJ classes in <span className="gold">Ahmedabad</span></> : <>DJ course for <span className="gold">{c.name}</span> students</>}
        lead={home ? "Professional one-to-one DJ training at TRP Mall, Bopal, on Pioneer DJ CDJ-3000X, DJM-A9 and Denon DJ SC6000 Prime." : `Train at Affection The DJ Academy in Ahmedabad on flagship Pioneer DJ and Denon DJ gear, with a schedule planned around your travel from ${c.name}.`}
        crumbs={[{ href: "/dj-course", label: "DJ Course" }, { label: c.name }]}
      >
        <div className="btn-row">
          <a className="btn btn-gold" href={whatsappLink(`Hi! I'm from ${c.name} and want to know about the DJ course and a free demo.`)} target="_blank" rel="noopener">Plan my schedule on WhatsApp</a>
          <Link className="btn btn-ghost" href="/dj-course">Course details →</Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="wrap split">
          <div>
            <div className="eyebrow">Getting here</div>
            <h2>{home ? "In the heart of Bopal" : c.distance + " to our studio"}</h2>
            <p className="lead" style={{ margin: "18px 0" }}>{c.travel}</p>
            <div className="note"><b>Planning tip</b>{c.tip}</div>
            <p className="muted small">{SITE.address.full}</p>
          </div>
          <div className="media" style={{ aspectRatio: "4/3" }}>
            <Image src={c.slug === "vadodara" || c.slug === "bhavnagar" || c.slug === "rajkot" ? "/images/garba-navratri-night.jpg" : c.slug === "surat" ? "/images/wedding-sangeet-dj.jpg" : "/images/club-night-crowd.jpg"} alt={`DJ event scene in ${c.name}, Gujarat`} fill sizes="(max-width: 900px) 100vw, 600px" />
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <div className="sec-head"><div className="eyebrow">The {c.name} scene</div><h2>What DJs in {c.name} <span className="gold">get booked for</span></h2><p className="lead">{c.scene}</p></div>
          <div className="grid g4">{c.focus.map((f) => <div className="card" key={f}><h3 style={{ fontSize: "1.2rem" }}>{f}</h3><p>Covered in depth in the course, with drills and mock events.</p></div>)}</div>
        </div>
      </section>

      {c.areas && (
        <section className="section tight">
          <div className="wrap">
            <h2 style={{ fontSize: "1.8rem", marginBottom: 18 }}>Easy to reach from across Ahmedabad</h2>
            <div className="chips">{c.areas.map((a) => <span className="chip" key={a}>{a}</span>)}</div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap">
          <div className="sec-head"><div className="eyebrow">Why train with us</div><h2>Worth the <span className="gold">journey</span></h2></div>
          <div className="grid g3">{WHY.map((w) => <div className="card" key={w.n}><span className="num">{w.n}</span><h3>{w.t}</h3><p>{w.d}</p></div>)}</div>
        </div>
      </section>

      <section className="section alt"><div className="wrap"><div className="sec-head center"><h2>{c.name} <span className="gold">FAQ</span></h2></div><FaqList items={faqs} /></div></section>

      <section className="section tight">
        <div className="wrap">
          <h2 style={{ fontSize: "1.4rem", marginBottom: 16 }}>Other cities</h2>
          <div className="chips">{CITIES.filter((x) => x.slug !== c.slug).map((x) => <Link className="chip" key={x.slug} href={`/dj-course/${x.slug}`}>{x.name}</Link>)}</div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
