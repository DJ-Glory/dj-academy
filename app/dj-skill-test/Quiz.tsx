"use client";
import { useState } from "react";
import Link from "next/link";
import { whatsappLink } from "@/lib/site";

const Q = [
  { q: "How many beats are in one bar of 4/4 dance music?", o: ["2", "4", "8", "16"], a: 1 },
  { q: "Songs usually change section at the start of a phrase. How many bars is a typical phrase?", o: ["3 or 5", "8, 16 or 32", "Always 12", "It's random"], a: 1 },
  { q: "You bring a new track in during a mix. What do you do with its LOW EQ first?", o: ["Boost it", "Turn it down, then swap basses on a phrase change", "Leave both basses up", "Turn the master up"], a: 1 },
  { q: "The mixer's red light is flashing. What's the right fix?", o: ["It's the target, keep going", "Lower the channel trim/gain so peaks sit in the amber", "Turn the amplifier up", "Boost all EQs"], a: 1 },
  { q: "What pitch % takes a 120 BPM track to 126 BPM?", o: ["+6%", "+5%", "+4.8%", "+3%"], a: 1 },
  { q: "Track A is 8A on the Camelot Wheel. Which is NOT a safe move?", o: ["9A", "7A", "8B", "3B"], a: 3 },
  { q: "You hear a 'flam' (two kicks slightly apart) and the new track is behind. You should…", o: ["Speed it up slightly", "Slow it down", "Hit Sync and stop listening", "Add more reverb"], a: 0 },
  { q: "Bollywood to hip-hop: which transition usually works best?", o: ["A 64-bar long blend", "A quick cut or an echo-out", "Two vocals on top of each other", "A backspin every time"], a: 1 },
  { q: "At a wedding, people leave the floor after your new track. Best next move?", o: ["Turn it up louder", "Read the room and play a crowd-pleaser or bridge track", "Keep playing your favourite genre", "Stop the music"], a: 1 },
  { q: "During the varmala and ceremony moments, the music should be…", o: ["Peak-time EDM", "Soft and emotional, with no announcements over key moments", "Dhol-heavy baraat anthems", "Silent"], a: 1 },
];

export default function Quiz() {
  const [i, setI] = useState(0); const [score, setScore] = useState(0); const [pick, setPick] = useState<number | null>(null); const [done, setDone] = useState(false);
  const choose = (k: number) => { if (pick !== null) return; setPick(k); if (k === Q[i].a) setScore(score + 1); };
  const next = () => { if (i + 1 >= Q.length) setDone(true); else { setI(i + 1); setPick(null); } };
  if (done) {
    const lvl = score >= 9 ? ["Level 3 ready", "You know the theory of a working DJ. Now it's about hours on real decks and crowds."] : score >= 6 ? ["Level 2 ready", "Solid basics. Harmonic mixing, transitions and crowd reading are your next steps."] : ["Level 1: start here", "Perfect time to build the foundations properly, from rhythm and BPM to your first clean mix."];
    return (
      <div className="tool center" style={{ maxWidth: 700, margin: "0 auto" }}>
        <div className="eyebrow">Your result</div>
        <div className="price gold">{score}/{Q.length}</div>
        <h2 style={{ fontSize: "2rem", margin: "10px 0" }}>{lvl[0]}</h2>
        <p className="muted">{lvl[1]}</p>
        <div className="btn-row" style={{ justifyContent: "center", marginTop: 26 }}>
          <a className="btn btn-gold" href={whatsappLink(`Hi! I scored ${score}/${Q.length} on the Affection DJ Skill Test. I'd like a free demo.`)} target="_blank" rel="noopener">Book a free demo</a>
          <button className="btn btn-ghost" onClick={() => { setI(0); setScore(0); setPick(null); setDone(false); }}>Try again</button>
          <Link className="btn btn-ghost" href="/learn">Study the guides</Link>
        </div>
      </div>
    );
  }
  const q = Q[i];
  return (
    <div className="tool" style={{ maxWidth: 760, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between" }} className="small muted"><span>Question {i + 1} of {Q.length}</span><span>Score {score}</span></div>
      <div style={{ height: 4, background: "var(--line)", borderRadius: 2, margin: "12px 0 22px" }}><div style={{ height: 4, width: `${(i / Q.length) * 100}%`, background: "var(--grad)", borderRadius: 2 }} /></div>
      <h2 style={{ fontSize: "1.7rem", textTransform: "none", fontFamily: "var(--body)", fontWeight: 600, lineHeight: 1.3 }}>{q.q}</h2>
      <div style={{ display: "grid", gap: 10, marginTop: 22 }}>
        {q.o.map((o, k) => {
          const state = pick === null ? "" : k === q.a ? "#3ee07a" : k === pick ? "#ff5c7a" : "";
          return <button key={k} onClick={() => choose(k)} style={{ textAlign: "left", padding: "14px 18px", borderRadius: 12, background: "#0a0c14", color: "var(--text)", border: `1px solid ${state || "var(--line)"}` }}>{o}</button>;
        })}
      </div>
      {pick !== null && <button className="btn btn-gold" style={{ marginTop: 22 }} onClick={next}>{i + 1 >= Q.length ? "See my level" : "Next question"}</button>}
    </div>
  );
}
