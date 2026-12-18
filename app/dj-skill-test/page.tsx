import type { Metadata } from "next";
import Quiz from "./Quiz";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Free DJ Skill Test – What's Your DJ Level?",
  description: "Ten real DJ scenarios on rhythm, EQ, beatmatching, harmonic mixing, crowd reading and weddings. Find your level for free with Affection The DJ Academy.",
  alternates: { canonical: "/dj-skill-test" },
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Free DJ Lab" title={<>DJ skill <span className="gold">test</span></>} lead="Ten questions based on our course levels. Two minutes. Find out where you stand." crumbs={[{ label: "Skill Test" }]} />
      <section className="section tight"><div className="wrap"><Quiz /></div></section>
    </>
  );
}
