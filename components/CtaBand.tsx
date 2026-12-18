import Link from "next/link";
import { SITE, whatsappLink } from "@/lib/site";
export default function CtaBand({ title = "Your next chapter starts here.", text = "Visit the studio, see the setups and play a CDJ-3000X in a free demo session. Seats are limited because every class is one-to-one." }: { title?: string; text?: string }) {
  return (
    <section className="section tight">
      <div className="wrap">
        <div className="cta">
          <div className="eyebrow">Admissions open</div>
          <h2>{title}</h2>
          <p className="lead" style={{ marginBottom: 30 }}>{text}</p>
          <div className="btn-row">
            <a className="btn btn-gold" href={whatsappLink()} target="_blank" rel="noopener">Book Free Demo on WhatsApp</a>
            <a className="btn btn-ghost" href={`tel:${SITE.phones[0].tel}`}>Call {SITE.phones[0].display}</a>
            <Link className="btn btn-ghost" href="/contact">Visit the studio</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
