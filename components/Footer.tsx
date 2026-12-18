import Link from "next/link";
import Image from "next/image";
import { SITE, FOUNDER, whatsappLink } from "@/lib/site";
import { CITIES } from "@/lib/cities";

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-grid">
          <div>
            <Image src="/images/logo-affection.png" alt="Affection The DJ Academy" width={190} height={126} />
            <p className="muted small" style={{ marginTop: 18, maxWidth: 320 }}>
              Professional one-to-one DJ training in Ahmedabad on Pioneer DJ and Denon DJ flagship consoles. Founded by DJ Glory.
            </p>
          </div>
          <div>
            <h4>Academy</h4>
            <ul>
              <li><Link href="/dj-course">DJ Course</Link></li>
              <li><Link href="/studio">Studio & Gear</Link></li>
              <li><Link href="/fees">Fees & Payment</Link></li>
              <li><Link href="/certificate">Denon DJ Certificate</Link></li>
              <li><Link href="/about">About DJ Glory</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Free DJ Lab</h4>
            <ul>
              <li><Link href="/dj-simulator">DJ Simulator</Link></li>
              <li><Link href="/dj-skill-test">DJ Skill Test</Link></li>
              <li><Link href="/dj-tools">BPM & Key Tools</Link></li>
              <li><Link href="/learn">Knowledge Hub</Link></li>
            </ul>
            <h4 style={{ marginTop: 28 }}>DJ Course In</h4>
            <ul>
              {CITIES.map((c) => <li key={c.slug}><Link href={`/dj-course/${c.slug}`}>{c.name}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4>Visit the studio</h4>
            <address style={{ fontStyle: "normal" }} className="muted small">{SITE.address.full}</address>
            <ul style={{ marginTop: 14 }}>
              {SITE.phones.map((p) => <li key={p.tel}><a href={`tel:${p.tel}`}>{p.display}</a></li>)}
              <li><a href={whatsappLink()} target="_blank" rel="noopener">WhatsApp us</a></li>
              <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li><a href={SITE.instagram} target="_blank" rel="noopener">Instagram {SITE.instagramHandle}</a></li>
              <li className="muted small">{SITE.hours}</li>
            </ul>
          </div>
        </div>
        <div className="ftr-bottom">
          <span>© {new Date().getFullYear()} {SITE.name}, Ahmedabad.</span>
          <span>Powered by <a href={FOUNDER.site} target="_blank" rel="noopener">DJ Glory</a></span>
        </div>
      </div>
    </footer>
  );
}
