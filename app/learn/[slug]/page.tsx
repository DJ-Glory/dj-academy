import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ARTICLES, getArticle } from "@/lib/articles";
import { SITE } from "@/lib/site";
import { crumbSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";

type P = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return ARTICLES.map((a) => ({ slug: a.slug })); }
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const a = getArticle((await params).slug); if (!a) return {};
  return { title: { absolute: a.seoTitle ?? a.title }, description: a.description, alternates: { canonical: `/learn/${a.slug}` }, openGraph: { type: "article", title: a.title, description: a.description } };
}

export default async function ArticlePage({ params }: P) {
  const a = getArticle((await params).slug); if (!a) notFound();
  const schema = { "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.description, author: { "@type": "Organization", name: SITE.name, url: SITE.url }, publisher: { "@id": `${SITE.url}/#academy` }, mainEntityOfPage: `${SITE.url}/learn/${a.slug}`, image: `${SITE.url}/og-image.jpg` };
  return (
    <>
      <JsonLd data={schema} />
      <JsonLd data={crumbSchema([{ name: "Learn", path: "/learn" }, { name: a.title, path: `/learn/${a.slug}` }])} />
      <PageHero eyebrow={`${a.kicker} · ${a.minutes} min read`} title={a.title} lead={a.description} crumbs={[{ href: "/learn", label: "Learn" }, { label: a.kicker }]} />
      <section className="section tight">
        <div className="wrap">
          <article className="prose">
            {a.body.map((b, i) => {
              if (b.type === "p") return <p key={i}>{b.text}</p>;
              if (b.type === "h") return <h2 key={i}>{b.text}</h2>;
              if (b.type === "list") return <ul key={i}>{b.items.map((x) => <li key={x}>{x}</li>)}</ul>;
              if (b.type === "tip") return <div className="note" key={i}><b>{b.label}</b>{b.text}</div>;
              return (
                <div className="tbl-wrap" key={i} style={{ margin: "22px 0" }}>
                  <table className="tbl"><thead><tr>{b.head.map((h) => <th key={h}>{h}</th>)}</tr></thead><tbody>{b.rows.map((r, k) => <tr key={k}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody></table>
                </div>
              );
            })}
            <p style={{ marginTop: 30 }}><Link href="/dj-course" style={{ color: "var(--gold2)" }}>Learn this hands-on in our 3-month DJ course →</Link></p>
          </article>
          <div className="chips" style={{ marginTop: 40 }}>{ARTICLES.filter((x) => x.slug !== a.slug).map((x) => <Link className="chip" key={x.slug} href={`/learn/${x.slug}`}>{x.title}</Link>)}</div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
