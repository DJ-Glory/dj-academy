import type { Metadata } from "next";
import { COURSE, inr, whatsappLink } from "@/lib/site";
import { crumbSchema, faqSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import FaqList from "@/components/FaqList";

export const metadata: Metadata = {
  title: "DJ Course Fees in Ahmedabad – ₹45,000 All-Inclusive",
  description: "Affection The DJ Academy fee: ₹45,000 paid upfront or ₹50,000 in 3 instalments. Includes CDJ-3000X gear, free practice, Student Handbook and Denon DJ certificate. UPI, cards, net banking, cash.",
  alternates: { canonical: "/fees" },
};

const faqs = [
  { q: "Are there any hidden costs?", a: "No. The fee covers all 36 one-to-one sessions, use of the flagship gear (CDJ-3000X, DJM-A9, SC6000 Prime), free extra practice whenever a console and the studio are available, the Student Handbook and the Denon DJ certificate." },
  { q: "How do instalments work?", a: "₹20,000 at joining, ₹15,000 in the first month and ₹15,000 in the second month, for a total of ₹50,000. Paying the full ₹45,000 at joining saves you ₹5,000." },
  { q: "Which payment methods do you accept?", a: "UPI, debit and credit cards, net banking, bank transfer and cash." },
  { q: "Can I really earn the fee back?", a: "There is a chance for selected graduates to recover their course fee within 6 months through paid performances at our events and shows. It depends on gig availability, student selection, performance requirements and mutually agreed payment terms, so it is not guaranteed." },
];

export default function Fees() {
  return (
    <>
      <JsonLd data={crumbSchema([{ name: "Fees", path: "/fees" }])} />
      <JsonLd data={faqSchema(faqs)} />
      <PageHero eyebrow="Course fee" title={<>One complete course. <span className="gold">One clear price.</span></>} lead="3 months · 36 one-to-one sessions · beginner to advanced. Everything included." crumbs={[{ label: "Fees" }]} />
      <section className="section">
        <div className="wrap">
          <div className="grid g2" style={{ maxWidth: 900, margin: "0 auto" }}>
            <div className="card" style={{ borderColor: "var(--line2)", padding: 40 }}>
              <span className="tag badge-best">Best value</span>
              <span className="num">Pay upfront</span>
              <div className="price gold">{inr(COURSE.feeUpfront)}</div>
              <p>Pay the full fee at joining and save ₹5,000.</p>
              <a className="btn btn-gold" style={{ marginTop: 24, width: "100%" }} href={whatsappLink("Hi! I want to join the DJ course with the upfront fee of ₹45,000.")} target="_blank" rel="noopener">Reserve my seat</a>
            </div>
            <div className="card" style={{ padding: 40 }}>
              <span className="num">3 instalments</span>
              <div className="price">{inr(COURSE.feeInstalments)}</div>
              <div className="rows">{COURSE.instalments.map((i) => <div key={i.label}><span className="muted">{i.label}</span><b>{inr(i.amount)}</b></div>)}</div>
              <a className="btn btn-ghost" style={{ marginTop: 24, width: "100%" }} href={whatsappLink("Hi! I want to join the DJ course on the 3-instalment plan.")} target="_blank" rel="noopener">Join on instalments</a>
            </div>
          </div>
          <div className="grid g2" style={{ maxWidth: 900, margin: "24px auto 0" }}>
            <div className="card"><h3>Included at no extra cost</h3><ul className="checks"><li>All flagship gear: CDJ-3000X, DJM-A9, SC6000 Prime</li><li>Free extra practice whenever a console and the studio are available</li><li>Student Handbook</li><li>Denon DJ certificate on completion</li></ul></div>
            <div className="card gold-card"><h3>Earn your fee back</h3><p>A chance to recover your course fee within 6 months through paid performances at our events and shows.</p><p className="small" style={{ marginTop: 12 }}>Subject to gig availability, student selection, performance requirements and mutually agreed payment terms. Performances and fee recovery are not guaranteed.</p></div>
          </div>
          <p className="center muted" style={{ marginTop: 28 }}>We accept all payment modes: {COURSE.paymentModes.join(" · ")}</p>
        </div>
      </section>
      <section className="section alt"><div className="wrap"><div className="sec-head center"><h2>Fee <span className="gold">FAQ</span></h2></div><FaqList items={faqs} /></div></section>
      <CtaBand />
    </>
  );
}
