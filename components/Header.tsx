"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV, whatsappLink } from "@/lib/site";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="hdr">
      <div className="wrap">
        <Link href="/" className="brand" aria-label="Affection The DJ Academy home">
          <Image src="/images/logo-mark.png" alt="Affection The DJ Academy logo" width={56} height={38} priority />
          <span>Affection<small>The DJ Academy</small></span>
        </Link>
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path.startsWith(n.href) ? "page" : undefined}>{n.label}</Link>
          ))}
        </nav>
        <a className="btn btn-gold desk" href={whatsappLink()} target="_blank" rel="noopener">Book Free Demo</a>
        <button className="menu-btn" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 6h18M3 12h18M3 18h18" />}</svg>
        </button>
      </div>
      <div className={`mobile-nav ${open ? "open" : ""}`}>
        {NAV.map((n) => <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</Link>)}
        <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
        <a className="btn btn-gold" href={whatsappLink()} target="_blank" rel="noopener">Book Free Demo</a>
      </div>
    </header>
  );
}
