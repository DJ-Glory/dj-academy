"use client";
import { useState } from "react";

const KEYS: Record<string, string> = { "1A": "A♭ minor", "1B": "B major", "2A": "E♭ minor", "2B": "F♯ major", "3A": "B♭ minor", "3B": "D♭ major", "4A": "F minor", "4B": "A♭ major", "5A": "C minor", "5B": "E♭ major", "6A": "G minor", "6B": "B♭ major", "7A": "D minor", "7B": "F major", "8A": "A minor", "8B": "C major", "9A": "E minor", "9B": "G major", "10A": "B minor", "10B": "D major", "11A": "F♯ minor", "11B": "A major", "12A": "D♭ minor", "12B": "E major" };
const wrap = (n: number) => ((n - 1 + 12) % 12) + 1;

export default function Tools() {
  const [o, setO] = useState(120); const [t, setT] = useState(128);
  const [bpm, setBpm] = useState(128); const [bars, setBars] = useState(32);
  const [num, setNum] = useState(8); const [let_, setLet] = useState<"A" | "B">("A");
  const [semis, setSemis] = useState(0);
  const pct = o > 0 ? ((t - o) / o) * 100 : 0;
  const verdict = Math.abs(pct) <= 3.5 ? "Easy blend" : Math.abs(pct) <= 6.5 ? "Fine for most tracks – listen to the vocal" : Math.abs(pct) <= 9 ? "Big move – keep it short or use Key Lock" : "Too big – use a cut, loop or half/double-time";
  const half = [o / 2, o * 2].map((x) => x.toFixed(1)).join(" or ");
  const code = `${num}${let_}`;
  const other = let_ === "A" ? "B" : "A";
  const safe = [`${num}${let_}`, `${wrap(num - 1)}${let_}`, `${wrap(num + 1)}${let_}`, `${num}${other}`];
  const boost = `${wrap(num + 2)}${let_}`;
  const shifted = `${wrap(num + semis * 7)}${let_}`;
  return (
    <div className="grid g2">
      <div className="tool">
        <h3>BPM & pitch % calculator</h3>
        <p className="muted small">Pitch % = (Target − Original) ÷ Original × 100</p>
        <div className="grid g2" style={{ gap: 12 }}>
          <div className="field"><label htmlFor="o">Original BPM</label><input id="o" type="number" value={o} min={40} max={220} step={0.1} onChange={(e) => setO(+e.target.value)} /></div>
          <div className="field"><label htmlFor="t">Target BPM</label><input id="t" type="number" value={t} min={40} max={220} step={0.1} onChange={(e) => setT(+e.target.value)} /></div>
        </div>
        <div className="result"><b>{pct >= 0 ? "+" : ""}{pct.toFixed(2)}%</b><p className="small">{verdict}</p><p className="small muted">1 BPM ≈ {(100 / (o || 1)).toFixed(2)}% at this tempo · half/double-time partners: {half} BPM</p></div>
      </div>
      <div className="tool">
        <h3>Beat, bar & phrase timer</h3>
        <p className="muted small">One beat = 60 ÷ BPM · one bar = 240 ÷ BPM</p>
        <div className="grid g2" style={{ gap: 12 }}>
          <div className="field"><label htmlFor="b">BPM</label><input id="b" type="number" value={bpm} min={40} max={220} onChange={(e) => setBpm(+e.target.value)} /></div>
          <div className="field"><label htmlFor="bars">Blend length</label><select id="bars" value={bars} onChange={(e) => setBars(+e.target.value)}>{[1, 2, 4, 8, 16, 32, 64].map((x) => <option key={x} value={x}>{x} bars</option>)}</select></div>
        </div>
        <div className="result"><b>{bpm > 0 ? ((240 / bpm) * bars).toFixed(1) : "–"} s</b><p className="small">for {bars} bars · 1 beat = {(60 / (bpm || 1)).toFixed(2)} s · 1 bar = {(240 / (bpm || 1)).toFixed(2)} s</p></div>
      </div>
      <div className="tool">
        <h3>Camelot key matcher</h3>
        <p className="muted small">Pick the key code of the track that&apos;s playing.</p>
        <div className="grid g2" style={{ gap: 12 }}>
          <div className="field"><label htmlFor="num">Number</label><select id="num" value={num} onChange={(e) => setNum(+e.target.value)}>{Array.from({ length: 12 }, (_, i) => <option key={i + 1}>{i + 1}</option>)}</select></div>
          <div className="field"><label htmlFor="let">Letter</label><select id="let" value={let_} onChange={(e) => setLet(e.target.value as "A" | "B")}><option value="A">A (minor)</option><option value="B">B (major)</option></select></div>
        </div>
        <div className="result">
          <b>{code}</b> <span className="muted">= {KEYS[code]}</span>
          <p className="small" style={{ marginTop: 8 }}>Safe moves: {safe.map((s) => `${s} (${KEYS[s]})`).join(" · ")}</p>
          <p className="small">Energy boost: {boost} ({KEYS[boost]}), use on purpose</p>
        </div>
      </div>
      <div className="tool">
        <h3>Key Lock off? Key shift</h3>
        <p className="muted small">Without Key Lock, about 5.9% of tempo change = 1 semitone, and each semitone moves the Camelot code 7 steps.</p>
        <div className="field"><label htmlFor="s">Semitones up / down</label><input id="s" type="range" min={-2} max={2} step={1} value={semis} onChange={(e) => setSemis(+e.target.value)} /></div>
        <div className="result"><b>{code} → {shifted}</b><p className="small">≈ {(semis * 5.95).toFixed(1)}% tempo change with Key Lock off.</p></div>
      </div>
    </div>
  );
}
