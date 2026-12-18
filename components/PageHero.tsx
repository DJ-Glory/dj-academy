import Link from "next/link";
import type { ReactNode } from "react";
export default function PageHero({ eyebrow, title, lead, crumbs, children }: { eyebrow: string; title: ReactNode; lead?: ReactNode; crumbs?: { href?: string; label: string }[]; children?: ReactNode }) {
  return (
    <section className="phero">
      <div className="wrap">
        {crumbs && (
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            {crumbs.map((c, i) => (<span key={i}>/ {c.href ? <Link href={c.href}>{c.label}</Link> : c.label}</span>))}
          </nav>
        )}
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children && <div style={{ marginTop: 30 }}>{children}</div>}
      </div>
    </section>
  );
}
