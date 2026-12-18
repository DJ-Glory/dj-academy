"use client";
import { useState } from "react";
import { whatsappLink } from "@/lib/site";
import { CITIES } from "@/lib/cities";

export default function DemoForm() {
  const [f, setF] = useState({ name: "", phone: "", city: "Ahmedabad", level: "Complete beginner", when: "" });
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hi! I'd like to book a free DJ demo.\nName: ${f.name}\nPhone: ${f.phone}\nCity: ${f.city}\nExperience: ${f.level}\nPreferred time: ${f.when || "Flexible"}`;
    window.open(whatsappLink(msg), "_blank", "noopener");
  };
  return (
    <form className="tool" onSubmit={submit} id="demo">
      <span className="num" style={{ color: "var(--gold)", fontFamily: "var(--head)", letterSpacing: ".2em" }}>FREE DEMO</span>
      <h2 style={{ fontSize: "2rem", margin: "8px 0" }}>Book your free demo</h2>
      <p className="muted small">Fill this in and it opens WhatsApp with your details ready to send.</p>
      <div className="field"><label htmlFor="n">Your name</label><input id="n" required value={f.name} onChange={set("name")} autoComplete="name" /></div>
      <div className="field"><label htmlFor="p">Phone / WhatsApp</label><input id="p" required type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" /></div>
      <div className="field"><label htmlFor="c">City</label><select id="c" value={f.city} onChange={set("city")}>{CITIES.map((c) => <option key={c.slug}>{c.name}</option>)}<option>Other</option></select></div>
      <div className="field"><label htmlFor="l">Experience</label><select id="l" value={f.level} onChange={set("level")}><option>Complete beginner</option><option>I can mix a little</option><option>Working DJ, want to go pro</option></select></div>
      <div className="field"><label htmlFor="w">Preferred day / time</label><input id="w" value={f.when} onChange={set("when")} placeholder="e.g. Saturday evening" /></div>
      <button className="btn btn-gold" style={{ marginTop: 22, width: "100%" }} type="submit">Send on WhatsApp</button>
    </form>
  );
}
