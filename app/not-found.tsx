import Link from "next/link";
export default function NotFound() {
  return (
    <section className="section center"><div className="wrap">
      <div className="eyebrow">404</div><h1>Track <span className="gold">not found</span></h1>
      <p className="lead" style={{ margin: "20px auto 30px" }}>This page isn&apos;t in the crate. Let&apos;s get you back on the beat.</p>
      <Link className="btn btn-gold" href="/">Back to home</Link>
    </div></section>
  );
}
