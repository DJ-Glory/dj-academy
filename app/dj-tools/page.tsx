import type { Metadata } from "next";
import Tools from "./Tools";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Free DJ Tools – BPM Pitch % Calculator & Camelot Key Matcher",
  description: "Free DJ tools: BPM to pitch % calculator, beat and bar timer, Camelot wheel key matcher and Key Lock semitone shift. By Affection The DJ Academy, Ahmedabad.",
  alternates: { canonical: "/dj-tools" },
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Free DJ Lab" title={<>BPM & key <span className="gold">tools</span></>} lead="The same maths we teach in class, as instant calculators. Plan transitions, match keys and stop guessing." crumbs={[{ label: "DJ Tools" }]} />
      <section className="section tight"><div className="wrap"><Tools /></div></section>
      <CtaBand />
    </>
  );
}
