import Link from "next/link";
import type { Metadata } from "next";
import { ARTICLES } from "@/lib/articles";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "DJ Knowledge Hub – Free Guides for Indian DJs",
  description: "Free DJ guides from Affection The DJ Academy: BPM and pitch maths, Camelot harmonic mixing, beatmatching by ear and the Indian wedding DJ guide.",
  alternates: { canonical: "/learn" },
};

export default function Learn() {
  return (
    <>
      <PageHero eyebrow="Knowledge Hub" title={<>Learn like a <span className="gold">pro DJ</span></>} lead="Free guides adapted from the Affection Student Handbook." crumbs={[{ label: "Learn" }]} />
      <section className="section tight">
        <div className="wrap grid g2">
          {ARTICLES.map((a) => (
            <Link href={`/learn/${a.slug}`} className="card" key={a.slug}>
              <span className="tag">{a.kicker}</span>
              <h3 style={{ fontSize: "1.6rem", marginTop: 16 }}>{a.title}</h3>
              <p>{a.description}</p>
              <p className="small" style={{ marginTop: 14, color: "var(--gold2)" }}>{a.minutes} min read →</p>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
