"use client";
import { useEffect, useRef, useState } from "react";

// A two-deck practice simulator. All music is synthesised live with the Web Audio API,
// so there are no audio files and no copyright issues.

type Track = { title: string; genre: string; bpm: number; key: string; root: number; minor: boolean; bass: (number | null)[]; stab: number[]; perc: number[] };

const TRACKS: Track[] = [
  { title: "Sunset Ritual", genre: "Afro House", bpm: 122, key: "8A", root: 110, minor: true, bass: [0, null, null, 0, null, null, 7, null, 0, null, null, 3, null, null, 5, null], stab: [3, 11], perc: [3, 7, 10, 14] },
  { title: "Bopal Nights", genre: "Tech House", bpm: 126, key: "9A", root: 82.41, minor: true, bass: [null, null, 0, null, null, null, 0, 12, null, null, 0, null, null, null, 0, 10], stab: [6], perc: [4, 12] },
  { title: "Dil Ki Dhun", genre: "BollyTech", bpm: 124, key: "7A", root: 73.42, minor: true, bass: [0, null, 0, null, 3, null, 3, null, 5, null, 5, null, 7, null, 5, null], stab: [2, 8, 14], perc: [2, 10] },
  { title: "Gold Hour", genre: "Melodic House", bpm: 120, key: "8B", root: 65.41, minor: false, bass: [0, null, null, null, 0, null, null, 7, null, null, 4, null, null, null, 7, null], stab: [0, 10], perc: [6, 14] },
];

type Deck = {
  track: Track; bpm: number; pitch: number; playing: boolean;
  anchorTime: number; anchorBeat: number; nextStep: number;
  gain?: GainNode; low?: BiquadFilterNode; mid?: BiquadFilterNode; high?: BiquadFilterNode; fader?: GainNode; xf?: GainNode;
};

const semi = (f: number, s: number) => f * Math.pow(2, s / 12);

export default function Simulator() {
  const ctxRef = useRef<AudioContext | null>(null);
  const noiseRef = useRef<AudioBuffer | null>(null);
  const decks = useRef<Deck[]>([
    { track: TRACKS[0], bpm: TRACKS[0].bpm, pitch: 0, playing: false, anchorTime: 0, anchorBeat: 0, nextStep: 0 },
    { track: TRACKS[1], bpm: TRACKS[1].bpm, pitch: 0, playing: false, anchorTime: 0, anchorBeat: 0, nextStep: 0 },
  ]);
  const [, force] = useState(0);
  const [ui, setUi] = useState({ beatA: 0, beatB: 0, offset: NaN });
  const [mix, setMix] = useState({ xf: 0, fA: 0.85, fB: 0.85, eq: [[0, 0, 0], [0, 0, 0]] as number[][] });

  const rerender = () => force((n) => n + 1);

  function audio() {
    if (ctxRef.current) return ctxRef.current;
    const ctx = new AudioContext();
    const master = ctx.createDynamicsCompressor();
    master.threshold.value = -10; master.connect(ctx.destination);
    const nb = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
    const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    noiseRef.current = nb;
    decks.current.forEach((dk, i) => {
      dk.gain = ctx.createGain(); dk.gain.gain.value = 0.7;
      dk.low = ctx.createBiquadFilter(); dk.low.type = "lowshelf"; dk.low.frequency.value = 220;
      dk.mid = ctx.createBiquadFilter(); dk.mid.type = "peaking"; dk.mid.frequency.value = 1000; dk.mid.Q.value = 0.8;
      dk.high = ctx.createBiquadFilter(); dk.high.type = "highshelf"; dk.high.frequency.value = 3500;
      dk.fader = ctx.createGain(); dk.xf = ctx.createGain();
      dk.gain.connect(dk.low); dk.low.connect(dk.mid); dk.mid.connect(dk.high); dk.high.connect(dk.fader); dk.fader.connect(dk.xf); dk.xf.connect(master);
      dk.fader.gain.value = i === 0 ? mix.fA : mix.fB;
    });
    ctxRef.current = ctx;
    applyXf(mix.xf);
    return ctx;
  }

  const beatAt = (dk: Deck, t: number) => dk.anchorBeat + ((t - dk.anchorTime) * dk.bpm) / 60;

  function reanchor(dk: Deck) {
    const ctx = ctxRef.current; if (!ctx) return;
    const now = ctx.currentTime;
    dk.anchorBeat = beatAt(dk, now); dk.anchorTime = now;
    dk.nextStep = Math.ceil(dk.anchorBeat * 4) / 4;
  }

  function playStep(dk: Deck, step: number, t: number) {
    const ctx = ctxRef.current!; const out = dk.gain!; const tr = dk.track; const s = ((step % 16) + 16) % 16;
    const spb = 60 / dk.bpm;
    if (s % 4 === 0) { // kick
      const o = ctx.createOscillator(); const g = ctx.createGain();
      o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
      g.gain.setValueAtTime(1.1, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.4);
    }
    const noise = (dur: number, vol: number, freq: number, type: BiquadFilterType = "highpass") => {
      const n = ctx.createBufferSource(); n.buffer = noiseRef.current; const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq;
      const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      n.connect(f); f.connect(g); g.connect(out); n.start(t); n.stop(t + dur + 0.02);
    };
    if (s % 4 === 2) noise(0.08, 0.35, 7000);
    else noise(0.03, 0.08, 9000);
    if (tr.perc.includes(s)) noise(0.06, 0.25, 2500, "bandpass");
    if (s === 4 || s === 12) noise(0.15, 0.3, 1800, "bandpass"); // clap
    const b = tr.bass[s];
    if (b !== null && b !== undefined) {
      const o = ctx.createOscillator(); o.type = "sawtooth"; o.frequency.value = semi(tr.root / 2, b);
      const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(140, t + spb * 0.4);
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.32, t + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + spb * 0.45);
      o.connect(f); f.connect(g); g.connect(out); o.start(t); o.stop(t + spb * 0.5);
    }
    if (tr.stab.includes(s)) {
      const third = tr.minor ? 3 : 4;
      [12, 12 + third, 19].forEach((iv) => {
        const o = ctx.createOscillator(); o.type = "triangle"; o.frequency.value = semi(tr.root, iv);
        const g = ctx.createGain(); g.gain.setValueAtTime(0.09, t); g.gain.exponentialRampToValueAtTime(0.001, t + spb * 0.9);
        o.connect(g); g.connect(out); o.start(t); o.stop(t + spb);
      });
    }
  }

  // Scheduler + UI loop
  useEffect(() => {
    let raf = 0;
    const timer = setInterval(() => {
      const ctx = ctxRef.current; if (!ctx) return;
      const horizon = ctx.currentTime + 0.12;
      decks.current.forEach((dk) => {
        if (!dk.playing) return;
        while (true) {
          const t = dk.anchorTime + ((dk.nextStep - dk.anchorBeat) * 60) / dk.bpm;
          if (t > horizon) break;
          if (t >= ctx.currentTime - 0.01) playStep(dk, Math.round(dk.nextStep * 4), t);
          dk.nextStep += 0.25;
        }
      });
    }, 25);
    const loop = () => {
      const ctx = ctxRef.current;
      if (ctx) {
        const [a, b] = decks.current; const now = ctx.currentTime;
        const ba = a.playing ? beatAt(a, now) : a.anchorBeat; const bb = b.playing ? beatAt(b, now) : b.anchorBeat;
        let off = (ba % 1) - (bb % 1); if (off > 0.5) off -= 1; if (off < -0.5) off += 1;
        setUi({ beatA: ba, beatB: bb, offset: a.playing && b.playing ? off : NaN });
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { clearInterval(timer); cancelAnimationFrame(raf); ctxRef.current?.close(); ctxRef.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function togglePlay(i: number) {
    const ctx = audio(); if (ctx.state === "suspended") ctx.resume();
    const dk = decks.current[i];
    if (dk.playing) { reanchor(dk); dk.playing = false; }
    else {
      dk.anchorTime = ctx.currentTime + 0.05; // anchorBeat keeps position (pause/resume)
      dk.nextStep = Math.ceil(dk.anchorBeat * 4) / 4; dk.playing = true;
    }
    rerender();
  }
  function cue(i: number) { const dk = decks.current[i]; audio(); dk.anchorBeat = 0; dk.anchorTime = ctxRef.current!.currentTime + 0.05; dk.nextStep = 0; rerender(); }
  function setPitch(i: number, p: number) { const dk = decks.current[i]; audio(); reanchor(dk); dk.pitch = p; dk.bpm = dk.track.bpm * (1 + p / 100); dk.nextStep = Math.ceil(beatAt(dk, ctxRef.current!.currentTime) * 4) / 4; rerender(); }
  function nudge(i: number, dir: number) { const dk = decks.current[i]; if (!ctxRef.current) return; dk.anchorTime -= dir * 0.012; dk.nextStep = Math.ceil(beatAt(dk, ctxRef.current.currentTime) * 4) / 4; }
  function sync(i: number) {
    const dk = decks.current[i]; const other = decks.current[1 - i]; const ctx = audio();
    setPitch(i, ((other.bpm / dk.track.bpm) - 1) * 100);
    if (dk.playing && other.playing) {
      const now = ctx.currentTime; let diff = (beatAt(other, now) % 1) - (beatAt(dk, now) % 1);
      if (diff > 0.5) diff -= 1; if (diff < -0.5) diff += 1;
      dk.anchorBeat = beatAt(dk, now) + diff; dk.anchorTime = now; dk.nextStep = Math.ceil(dk.anchorBeat * 4) / 4;
    }
  }
  function load(i: number, t: Track) { const dk = decks.current[i]; dk.track = t; dk.pitch = 0; dk.bpm = t.bpm; dk.playing = false; dk.anchorBeat = 0; dk.nextStep = 0; rerender(); }
  function applyXf(x: number) {
    const [a, b] = decks.current; if (!a.xf || !b.xf) return;
    const p = (x + 1) / 2; a.xf.gain.value = Math.cos(p * Math.PI / 2); b.xf.gain.value = Math.sin(p * Math.PI / 2);
  }
  function setEq(i: number, band: number, v: number) {
    audio(); const dk = decks.current[i]; const node = [dk.low, dk.mid, dk.high][band]!; node.gain.value = v;
    const eq = mix.eq.map((r) => [...r]); eq[i][band] = v; setMix({ ...mix, eq });
  }
  function setFader(i: number, v: number) { audio(); decks.current[i].fader!.gain.value = v; setMix({ ...mix, [i ? "fB" : "fA"]: v }); }

  const synced = !isNaN(ui.offset) && Math.abs(ui.offset) < 0.025 && Math.abs(decks.current[0].bpm - decks.current[1].bpm) < 0.05;

  const deckUI = (i: number) => {
    const dk = decks.current[i]; const beat = i ? ui.beatB : ui.beatA; const cur = Math.floor(((beat % 4) + 4) % 4);
    return (
      <div className="sim-deck">
        <div className="sim-head">
          <div><small>Deck {i ? "B" : "A"} · {dk.track.genre}</small><strong>{dk.track.title}</strong></div>
          <select aria-label={`Load track on deck ${i ? "B" : "A"}`} value={dk.track.title} onChange={(e) => load(i, TRACKS.find((t) => t.title === e.target.value)!)}>
            {TRACKS.map((t) => <option key={t.title}>{t.title}</option>)}
          </select>
        </div>
        <div className="sim-readout">
          <div><small>BPM</small><b>{dk.bpm.toFixed(1)}</b></div>
          <div><small>Pitch</small><b>{dk.pitch >= 0 ? "+" : ""}{dk.pitch.toFixed(2)}%</b></div>
          <div><small>Key</small><b className="gold">{dk.track.key}</b></div>
          <div><small>Bar.Beat</small><b>{Math.floor(beat / 4) + 1}.{cur + 1}</b></div>
        </div>
        <div className="beats">{[0, 1, 2, 3].map((b) => <span key={b} className={dk.playing && b === cur ? "on" : ""} />)}</div>
        <div className={`sim-jog ${dk.playing ? "spin" : ""}`} style={{ animationDuration: `${(60 / dk.bpm) * 4}s` }} />
        <div className="sim-btns">
          <button onClick={() => cue(i)}>Cue</button>
          <button className="play" onClick={() => togglePlay(i)}>{dk.playing ? "❚❚" : "▶"}</button>
          <button onClick={() => sync(i)}>Sync</button>
        </div>
        <div className="sim-btns">
          <button onClick={() => nudge(i, -1)} aria-label="Nudge back">◀ Nudge</button>
          <button onClick={() => nudge(i, 1)} aria-label="Nudge forward">Nudge ▶</button>
        </div>
        <label className="sim-lab">Tempo ±8%
          <input type="range" min={-8} max={8} step={0.05} value={dk.pitch} onChange={(e) => setPitch(i, +e.target.value)} />
        </label>
      </div>
    );
  };

  return (
    <div className="sim">
      <style>{`
        .sim{display:grid;grid-template-columns:1fr 300px 1fr;gap:18px;background:linear-gradient(160deg,#141829,#0a0c14);border:1px solid var(--line2);border-radius:22px;padding:22px}
        .sim-deck,.sim-mixer{background:rgba(255,255,255,.03);border:1px solid var(--line);border-radius:16px;padding:18px;display:grid;gap:14px;align-content:start}
        .sim-head{display:flex;justify-content:space-between;gap:10px;align-items:start}
        .sim-head small,.sim-readout small{display:block;font-size:.66rem;color:var(--dim);text-transform:uppercase;letter-spacing:.14em}
        .sim-head strong{font-family:var(--head);font-size:1.3rem;text-transform:uppercase}
        .sim select{background:#0a0c14;color:var(--text);border:1px solid var(--line);border-radius:8px;padding:6px}
        .sim-readout{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
        .sim-readout div{background:#090b12;border:1px solid var(--line);border-radius:8px;padding:8px}
        .sim-readout b{font-family:var(--head);font-size:1.15rem}
        .beats{display:flex;gap:6px}.beats span{flex:1;height:8px;border-radius:4px;background:rgba(255,255,255,.08)}.beats span.on{background:var(--gold);box-shadow:0 0 12px var(--gold)}
        .sim-jog{width:150px;height:150px;margin:0 auto;border-radius:50%;background:radial-gradient(circle,#1d2236 0 28%,#0b0d16 29% 62%,#262d47 63% 66%,#0b0d16 67%);border:2px solid rgba(233,180,60,.4);position:relative}
        .sim-jog::after{content:"";position:absolute;top:8px;left:50%;width:4px;height:26px;background:var(--gold);transform:translateX(-50%);border-radius:2px}
        .sim-jog.spin{animation:spin linear infinite}
        .sim-btns{display:flex;gap:8px}.sim-btns button{flex:1;background:#0a0c14;border:1px solid var(--line);color:var(--text);border-radius:10px;padding:10px;font-family:var(--head);text-transform:uppercase;letter-spacing:.08em}
        .sim-btns button:hover{border-color:var(--gold)}.sim-btns .play{background:var(--grad);color:#140f02;border:0;font-size:1.1rem}
        .sim-lab{display:grid;gap:6px;font-size:.72rem;color:var(--muted);text-transform:uppercase;letter-spacing:.12em;font-family:var(--head)}
        .sim input[type=range]{width:100%;accent-color:var(--gold)}
        .eqgrid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
        .meter{height:46px;border-radius:10px;background:#090b12;border:1px solid var(--line);position:relative;overflow:hidden}
        .meter i{position:absolute;top:6px;bottom:6px;width:6px;border-radius:3px;background:var(--gold);transition:left .05s}
        .meter::after{content:"";position:absolute;left:50%;top:0;bottom:0;width:1px;background:rgba(255,255,255,.3)}
        @media(max-width:1000px){.sim{grid-template-columns:1fr}.sim-mixer{order:3}}
      `}</style>
      {deckUI(0)}
      <div className="sim-mixer">
        <div className="sim-head"><div><small>Mixer</small><strong>2-Channel</strong></div></div>
        <div className="eqgrid">
          {[0, 1].map((i) => (
            <div key={i} style={{ display: "grid", gap: 10 }}>
              <div className="center small head gold">CH {i ? "B" : "A"}</div>
              {["Hi", "Mid", "Low"].map((n, k) => {
                const band = 2 - k;
                return <label className="sim-lab" key={n}>{n} {mix.eq[i][band] > 0 ? "+" : ""}{mix.eq[i][band]}dB<input type="range" min={-26} max={6} step={1} value={mix.eq[i][band]} onChange={(e) => setEq(i, band, +e.target.value)} /></label>;
              })}
              <label className="sim-lab">Fader<input type="range" min={0} max={1} step={0.01} value={i ? mix.fB : mix.fA} onChange={(e) => setFader(i, +e.target.value)} /></label>
            </div>
          ))}
        </div>
        <label className="sim-lab">Crossfader<input type="range" min={-1} max={1} step={0.01} value={mix.xf} onChange={(e) => { setMix({ ...mix, xf: +e.target.value }); audio(); applyXf(+e.target.value); }} /></label>
        <div>
          <div className="sim-lab" style={{ marginBottom: 6 }}>Beat alignment {isNaN(ui.offset) ? "(play both decks)" : synced ? "· In sync ✓" : ui.offset > 0 ? "· A is ahead" : "· B is ahead"}</div>
          <div className="meter">{!isNaN(ui.offset) && <i style={{ left: `calc(${50 + ui.offset * 90}% - 3px)`, background: synced ? "#3ee07a" : "var(--gold)" }} />}</div>
        </div>
      </div>
      {deckUI(1)}
    </div>
  );
}
