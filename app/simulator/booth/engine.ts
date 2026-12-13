/*
 * DJ booth engine: two decks + 2-channel mixer, all music synthesized live with
 * Web Audio (no audio files, no libraries). Ported from the djmarkett booth.
 *
 * mountBooth(root) wires up the markup rendered by Booth.tsx and returns a
 * cleanup function that stops all audio and removes every listener.
 */

type Genre = 'afro' | 'latin' | 'arabic' | 'tech'

interface Track { g: Genre; title: string; bpm: number; key: string; tr: number; alt: number }

interface Channel {
  in: GainNode; trim: GainNode
  low: BiquadFilterNode; mid: BiquadFilterNode; hi: BiquadFilterNode
  lp: BiquadFilterNode; hp: BiquadFilterNode
  deck: GainNode; fader: GainNode; xf: GainNode; an: AnalyserNode
}

interface Engine {
  ctx: AudioContext; noise: AudioBuffer; master: GainNode; an: AnalyserNode
  fxSend: GainNode; delay: DelayNode; fb: GainNode; dWet: GainNode
  conv: ConvolverNode; rWet: GainNode; space: GainNode
  ch: [Channel, Channel]
}

type Dest = AudioNode
type Out = (part: string) => Dest | null
type Pattern = (s: number, t: number, spb: number, o: Out, V: Track) => void

interface Seq { len: number; fn: (s: number, t: number, spb: number) => void; on: boolean; bpm: number; swing: number; step: number; next: number }
interface DeckState { track: number; tempo: number; synced: boolean; played: number; seq: Seq }

/* ======================================================
   TRACK CRATE (8 sketches, 2 per genre)
   ====================================================== */
const GNAME: Record<Genre, string> = { afro: 'Afro House', latin: 'Latin House', arabic: 'Arabic House', tech: 'Tech House' }
const GSHORT: Record<Genre, string> = { afro: 'AFRO', latin: 'LATIN', arabic: 'ARABIC', tech: 'TECH' }
const SWING: Record<Genre, number> = { afro: 0.09, latin: 0.05, arabic: 0.03, tech: 0 }
const BRAND = 'AFFECTION'
export const LIB: Track[] = [
  { g: 'afro',   title: 'Sunset Ritual', bpm: 122, key: '8A',    tr: 0,  alt: 0 },
  { g: 'afro',   title: 'Sahel Drums',   bpm: 121, key: '5A',    tr: 3,  alt: 1 },
  { g: 'latin',  title: 'Calle Pune',    bpm: 124, key: '7A',    tr: 0,  alt: 0 },
  { g: 'latin',  title: 'Noche Azul',    bpm: 123, key: '10A',   tr: -3, alt: 1 },
  { g: 'arabic', title: 'Desert Drum',   bpm: 120, key: 'D·HJZ', tr: 0,  alt: 0 },
  { g: 'arabic', title: 'Oasis Lights',  bpm: 118, key: 'E·HJZ', tr: 2,  alt: 1 },
  { g: 'tech',   title: 'After Hours',   bpm: 126, key: '4A',    tr: 0,  alt: 0 },
  { g: 'tech',   title: 'Warehouse 4AM', bpm: 127, key: '6A',    tr: 2,  alt: 1 },
]

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
const mtof = (m: number) => 440 * Math.pow(2, (m - 69) / 12)
const pad2 = (n: number) => String(n).padStart(2, '0')

export function mountBooth(root: HTMLElement): () => void {
  const $ = <T extends Element = HTMLElement>(s: string, c: ParentNode = root) => c.querySelector(s) as T
  const $$ = <T extends Element = HTMLElement>(s: string, c: ParentNode = root) => Array.from(c.querySelectorAll(s)) as T[]
  const ac = new AbortController()
  type EvMap = HTMLElementEventMap & DocumentEventMap & WindowEventMap
  const on = <K extends keyof EvMap>(
    el: EventTarget, type: K, fn: (e: EvMap[K]) => void, opts: AddEventListenerOptions = {},
  ) => el.addEventListener(type, fn as EventListener, { ...opts, signal: ac.signal })
  const timeouts = new Set<ReturnType<typeof setTimeout>>()
  const later = (fn: () => void, ms: number) => {
    const id = setTimeout(() => { timeouts.delete(id); fn() }, ms)
    timeouts.add(id)
  }
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

  /* ======================================================
     AUDIO GRAPH
     ====================================================== */
  let A: Engine | null = null
  let X!: Engine // set by initAudio(); instruments only run after it
  let tickTimer: ReturnType<typeof setInterval> | null = null
  const FX = { type: 'echo' as 'echo' | 'reverb', on: false, level: 0.4 }
  let XF = 0

  function initAudio(): boolean {
    if (A) { if (A.ctx.state === 'suspended') void A.ctx.resume(); return true }
    const C = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!C) return false
    const c = new C()
    const nb = c.createBuffer(1, c.sampleRate * 1.5, c.sampleRate), d = nb.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
    const master = c.createGain(); master.gain.value = 0.84
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 4; comp.attack.value = 0.004; comp.release.value = 0.22
    const lim = c.createDynamicsCompressor(); lim.threshold.value = -2; lim.ratio.value = 20; lim.attack.value = 0.001; lim.release.value = 0.08
    const an = c.createAnalyser(); an.fftSize = 256; an.smoothingTimeConstant = 0.7
    master.connect(comp); comp.connect(lim); lim.connect(an); an.connect(c.destination)
    // FX: tempo-synced echo + convolution reverb on a shared send
    const fxSend = c.createGain(); fxSend.gain.value = 0
    const delay = c.createDelay(2), fb = c.createGain(); fb.gain.value = 0.42
    const dlp = c.createBiquadFilter(); dlp.type = 'lowpass'; dlp.frequency.value = 3800
    const dWet = c.createGain(); dWet.gain.value = 0
    fxSend.connect(delay); delay.connect(dlp); dlp.connect(fb); fb.connect(delay); dlp.connect(dWet); dWet.connect(master)
    const conv = c.createConvolver(); conv.buffer = impulse(c, 2.6)
    const rWet = c.createGain(); rWet.gain.value = 0
    fxSend.connect(conv); conv.connect(rWet); rWet.connect(master)
    const space = c.createGain(); space.gain.value = 0.12; space.connect(conv)
    const sr = c.createGain(); sr.gain.value = 0.5; conv.connect(sr); sr.connect(master)
    A = X = { ctx: c, noise: nb, master, an, fxSend, delay, fb, dWet, conv, rWet, space, ch: [] as unknown as [Channel, Channel] }
    A.ch = [mkChannel(c, A), mkChannel(c, A)]
    $$('.knob').forEach(knobApply); [0, 1].forEach(faderApply)
    applyXf(); applyFx(); setDelayTime()
    tickTimer = setInterval(tick, 25)
    return true
  }
  function impulse(c: AudioContext, sec: number) {
    const len = c.sampleRate * sec, b = c.createBuffer(2, len, c.sampleRate)
    for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2) }
    return b
  }
  function mkChannel(c: AudioContext, E: Engine): Channel {
    const bq = (type: BiquadFilterType, f: number, q?: number) => { const b = c.createBiquadFilter(); b.type = type; b.frequency.value = f; if (q) b.Q.value = q; return b }
    const o: Channel = {
      in: c.createGain(), trim: c.createGain(),
      low: bq('lowshelf', 200), mid: bq('peaking', 1000, 0.7), hi: bq('highshelf', 3200),
      lp: bq('lowpass', 20000, 1.2), hp: bq('highpass', 10, 1.2),
      deck: c.createGain(), fader: c.createGain(), xf: c.createGain(), an: c.createAnalyser(),
    }
    o.deck.gain.value = 0; o.fader.gain.value = 0.72; o.an.fftSize = 256
    o.in.connect(o.trim); o.trim.connect(o.low); o.low.connect(o.mid); o.mid.connect(o.hi); o.hi.connect(o.lp); o.lp.connect(o.hp)
    o.hp.connect(o.deck); o.deck.connect(o.fader); o.fader.connect(o.an); o.fader.connect(o.xf); o.xf.connect(E.master)
    o.xf.connect(E.fxSend); o.xf.connect(E.space)
    return o
  }
  function applyXf() {
    if (!A) return
    const p = (XF + 1) / 2, t = A.ctx.currentTime
    A.ch[0].xf.gain.setTargetAtTime(Math.cos(p * Math.PI / 2), t, 0.015)
    A.ch[1].xf.gain.setTargetAtTime(Math.sin(p * Math.PI / 2), t, 0.015)
  }
  function applyFx() {
    if (!A) return
    const t = A.ctx.currentTime
    A.fxSend.gain.setTargetAtTime(FX.on ? 1 : 0, t, 0.02)
    A.dWet.gain.setTargetAtTime(FX.type === 'echo' ? FX.level : 0, t, 0.05)
    A.rWet.gain.setTargetAtTime(FX.type === 'reverb' ? FX.level * 1.4 : 0, t, 0.05)
  }
  function setDelayTime() { if (A) A.delay.delayTime.setTargetAtTime(60 / DK[MASTER].seq.bpm * 0.75, A.ctx.currentTime, 0.05) }

  /* ---------- instruments ---------- */
  function envGain(t: number, a: number, peak: number, dec: number) {
    const g = X.ctx.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + a)
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec)
    return g
  }
  function osc(type: OscillatorType, f: number, t: number, stop: number) { const o = X.ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.start(t); o.stop(stop); return o }
  function noiseSrc(t: number, dur: number) { const s = X.ctx.createBufferSource(); s.buffer = X.noise; s.start(t, Math.random() * 0.9, dur + 0.05); return s }
  function filt(type: BiquadFilterType, f: number, q?: number) { const b = X.ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; if (q) b.Q.value = q; return b }
  function kick(t: number, v: number, dest: Dest, hard?: boolean) {
    const o = osc('sine', hard ? 175 : 155, t, t + 0.6)
    o.frequency.exponentialRampToValueAtTime(hard ? 46 : 50, t + (hard ? 0.09 : 0.12))
    const g = envGain(t, 0.002, v, hard ? 0.38 : 0.44); o.connect(g); g.connect(dest)
    const n = noiseSrc(t, 0.02), hp = filt('highpass', 2200), g2 = envGain(t, 0.001, v * 0.18, 0.018)
    n.connect(hp); hp.connect(g2); g2.connect(dest)
  }
  function noiseHit(t: number, type: BiquadFilterType, f: number, q: number, dec: number, v: number, dest: Dest) {
    const n = noiseSrc(t, dec + 0.02), b = filt(type, f, q), g = envGain(t, 0.001, v, dec); n.connect(b); b.connect(g); g.connect(dest)
  }
  const hat = (t: number, v: number, dest: Dest, open?: boolean) => noiseHit(t, 'highpass', open ? 7200 : 8200, 0.8, open ? 0.2 : 0.035, v, dest)
  const shaker = (t: number, v: number, dest: Dest) => noiseHit(t, 'bandpass', 6400, 1.3, 0.05, v, dest)
  function clap(t: number, v: number, dest: Dest) { for (let i = 0; i < 3; i++) noiseHit(t + i * 0.011, 'bandpass', 1350, 1, 0.018, v * 0.8, dest); noiseHit(t + 0.033, 'bandpass', 1250, 0.8, 0.17, v, dest) }
  function rim(t: number, v: number, dest: Dest) { const o = osc('triangle', 1750, t, t + 0.08), g = envGain(t, 0.001, v, 0.035); o.connect(g); g.connect(dest); noiseHit(t, 'bandpass', 3200, 2, 0.02, v * 0.5, dest) }
  function clave(t: number, v: number, dest: Dest) { const o = osc('sine', 2500, t, t + 0.12), g = envGain(t, 0.001, v, 0.07); o.connect(g); g.connect(dest) }
  function cowbell(t: number, v: number, dest: Dest) { const b = filt('bandpass', 1050, 0.9), g = envGain(t, 0.001, v, 0.22); osc('square', 545, t, t + 0.3).connect(b); osc('square', 815, t, t + 0.3).connect(b); b.connect(g); g.connect(dest) }
  function conga(t: number, f: number, v: number, dest: Dest, dec?: number) {
    const o = osc('sine', f * 1.55, t, t + 0.5); o.frequency.exponentialRampToValueAtTime(f, t + 0.018)
    const g = envGain(t, 0.002, v, dec || 0.26); o.connect(g); g.connect(dest)
    noiseHit(t, 'bandpass', 2400, 1.5, 0.012, v * 0.35, dest)
  }
  function tek(t: number, v: number, dest: Dest) { const o = osc('sine', 720, t, t + 0.1), g = envGain(t, 0.001, v * 0.6, 0.05); o.connect(g); g.connect(dest); noiseHit(t, 'highpass', 3500, 0.7, 0.045, v, dest) }
  function bass(t: number, m: number, dur: number, v: number, dest: Dest, cut?: number, q?: number) {
    const f = mtof(m), c0 = cut || 520, lp = filt('lowpass', c0 * 2.6, q || 5)
    lp.frequency.setValueAtTime(c0 * 2.6, t); lp.frequency.exponentialRampToValueAtTime(c0, t + Math.min(dur, 0.25))
    const g = X.ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.006)
    g.gain.setValueAtTime(v, t + dur * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    osc('sawtooth', f, t, t + dur + 0.05).connect(lp)
    const sub = osc('sine', f, t, t + dur + 0.05), sg = X.ctx.createGain(); sg.gain.value = 0.9; sub.connect(sg); sg.connect(g)
    lp.connect(g); g.connect(dest)
  }
  function stab(t: number, notes: number[], dur: number, v: number, dest: Dest, cut?: number) {
    const c0 = cut || 2200, lp = filt('lowpass', c0, 1.5), g = envGain(t, 0.004, v, dur)
    lp.frequency.setValueAtTime(c0 * 1.8, t); lp.frequency.exponentialRampToValueAtTime(c0 * 0.5, t + dur)
    notes.forEach(m => {
      const f = mtof(m)
      const a = osc('sawtooth', f, t, t + dur + 0.1); a.detune.value = -7; a.connect(lp)
      const b = osc('triangle', f, t, t + dur + 0.1); b.detune.value = 6; b.connect(lp)
    })
    lp.connect(g); g.connect(dest)
  }
  function pad(t: number, notes: number[], dur: number, v: number, dest: Dest) {
    const lp = filt('lowpass', 950, 0.7), g = X.ctx.createGain()
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + dur * 0.35); g.gain.setValueAtTime(v, t + dur * 0.7); g.gain.linearRampToValueAtTime(0.0001, t + dur)
    notes.forEach((m, i) => { const a = osc('sawtooth', mtof(m), t, t + dur + 0.05); a.detune.value = i % 2 ? 9 : -9; a.connect(lp) })
    lp.connect(g); g.connect(dest)
  }
  function pluck(t: number, m: number, v: number, dest: Dest, dec?: number, cut?: number, type?: OscillatorType) {
    const dd = dec || 0.32, lp = filt('lowpass', cut || 3200, 2), g = envGain(t, 0.003, v, dd)
    lp.frequency.setValueAtTime(cut || 3200, t); lp.frequency.exponentialRampToValueAtTime(380, t + dd)
    osc(type || 'sawtooth', mtof(m), t, t + dd + 0.1).connect(lp)
    const s = osc('sine', mtof(m) * 2, t, t + 0.2), sg = envGain(t, 0.002, v * 0.3, 0.12); s.connect(sg); sg.connect(g)
    lp.connect(g); g.connect(dest)
  }
  function lead(t: number, m: number, dur: number, v: number, dest: Dest) {
    const f = mtof(m), lp = filt('lowpass', 2600, 1.2), g = X.ctx.createGain()
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.03); g.gain.setValueAtTime(v, t + dur * 0.75); g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.08)
    const a = osc('sawtooth', f * 0.985, t, t + dur + 0.15), b = osc('triangle', f, t, t + dur + 0.15)
    a.frequency.exponentialRampToValueAtTime(f, t + 0.06)
    const lfo = osc('sine', 5.6, t, t + dur + 0.15), lg = X.ctx.createGain()
    lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * 0.012, t + Math.min(0.25, dur))
    lfo.connect(lg); lg.connect(a.frequency); lg.connect(b.frequency)
    a.connect(lp); b.connect(lp); lp.connect(g); g.connect(dest)
  }

  /* ---------- genre patterns: o(part) returns a destination or null ---------- */
  const CH_AFRO = [[57, 60, 64, 67], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 67]], ROOT_AFRO = [45, 45, 41, 43]
  const AFRO_MEL: Record<number, number> = { 34: 76, 35: 74, 38: 72, 42: 69, 44: 72, 50: 76, 51: 79, 54: 76, 58: 74, 60: 72, 62: 69 }
  const CH_LAT = [[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71], [57, 61, 64, 67]], ROOT_LAT = [38, 43, 36, 45]
  const HIJAZ: Record<number, [number, number, number]> = {}
  ;([[0, 62, 2], [2, 63, 2], [4, 66, 4], [8, 67, 2], [10, 66, 2], [12, 63, 4], [16, 62, 6], [24, 69, 2], [26, 70, 2], [28, 69, 4],
    [32, 72, 3], [35, 70, 1], [36, 69, 2], [38, 67, 2], [40, 66, 4], [44, 67, 2], [46, 66, 2], [48, 63, 4], [52, 62, 10]] as [number, number, number][])
    .forEach(n => { HIJAZ[n[0]] = n })

  const GEN: Record<Genre, Pattern> = {
    afro(s, t, spb, o, V) {
      const i = s % 16, b = (s >> 4) % 4, T = V.tr, alt = V.alt
      let x: Dest | null
      if ((x = o('kick')) && i % 4 === 0) kick(t, 0.95, x)
      if ((x = o('clap'))) { if (i === 4 || i === 12) { clap(t, 0.2, x); rim(t, 0.06, x) } if (i === 1 || i === 9) rim(t, 0.045, x); if (alt && b === 3 && i === 14) clap(t, 0.12, x) }
      if ((x = o('hats'))) { if (i % 4 === 2) hat(t, 0.17, x); if (i === 14 && b % 2) hat(t, 0.1, x, true); shaker(t, i % 2 ? 0.05 : 0.085, x) }
      if ((x = o('perc'))) {
        const H = alt ? [2, 5, 10, 13] : [3, 6, 11, 14], L = alt ? [7, 8, 15] : [7, 15]
        if (H.includes(i)) conga(t, alt ? 350 : 330, 0.22, x)
        if (L.includes(i)) conga(t, alt ? 196 : 220, 0.26, x, 0.3)
        if (i === 10 && !alt) conga(t, 440, 0.14, x, 0.16)
      }
      if ((x = o('bass'))) {
        const r = ROOT_AFRO[b] + T
        if (alt) { if (i === 0) bass(t, r, spb * 1.5, 0.3, x, 420); if (i === 3) bass(t, r + 12, spb, 0.18, x, 520); if (i === 6) bass(t, r, spb * 2, 0.28, x, 420); if (i === 10) bass(t, r + 7, spb * 1.5, 0.24, x, 460); if (i === 13) bass(t, r + 10, spb, 0.2, x, 460) }
        else { if (i === 2) bass(t, r, spb * 2, 0.32, x, 480); if (i === 7) bass(t, r, spb, 0.26, x, 480); if (i === 10) bass(t, r + 12, spb, 0.2, x, 520); if (i === 11) bass(t, r, spb * 1.6, 0.28, x, 480); if (i === 14) bass(t, r + 7, spb * 1.5, 0.24, x, 480) }
      }
      if ((x = o('keys')) && (alt ? (i === 6 || i === 14) : (i === 3 || i === 11))) stab(t, CH_AFRO[b].map(m => m + T), spb * 1.4, 0.05, x, 1900)
      if ((x = o('pad')) && i === 0) pad(t, CH_AFRO[b].map(m => m - 12 + T), spb * 16, 0.03, x)
      if ((x = o('lead'))) { const m = AFRO_MEL[s % 64]; if (m) pluck(t, m + T, 0.1, x, 0.4, 2600, 'triangle') }
    },
    latin(s, t, spb, o, V) {
      const i = s % 16, b = (s >> 4) % 4, T = V.tr, alt = V.alt, s32 = s % 32
      let x: Dest | null
      if ((x = o('kick')) && i % 4 === 0) kick(t, 0.9, x)
      if ((x = o('clap')) && (i === 4 || i === 12)) clap(t, 0.24, x)
      if ((x = o('hats'))) { if (i % 4 === 2) hat(t, 0.13, x, true); hat(t, i % 4 === 0 ? 0.03 : 0.05, x) }
      if ((x = o('perc'))) {
        const CL = alt ? [4, 8, 16, 22, 28] : [0, 6, 12, 20, 24]
        if (CL.includes(s32)) clave(t, 0.16, x)
        if ((alt || b >= 2) && i % 4 === 2) cowbell(t, 0.05, x)
        if (i === 3 || i === 11) conga(t, 392, 0.2, x, 0.14)
        if (i === 6 || i === 7 || i === 14 || i === 15) conga(t, 196, 0.24, x, 0.32)
      }
      if ((x = o('bass'))) {
        const lr = ROOT_LAT[b] + T, nr = ROOT_LAT[(b + 1) % 4] + T
        if (i === 0) bass(t, lr, spb * 3, 0.3, x, 460); if (i === 6) bass(t, lr + 7, spb * 3, 0.28, x, 460); if (i === 12) bass(t, nr, spb * 3.5, 0.3, x, 460)
      }
      if ((x = o('keys'))) {
        const hits = alt ? [2, 4, 7, 10, 12, 15] : [0, 3, 6, 8, 11, 14], hi = hits.indexOf(i)
        if (hi >= 0) { const ch = CH_LAT[b].map(m => m + 12 + T); stab(t, hi % 2 ? ch.slice(2) : ch.slice(0, 3), spb * 0.9, 0.05, x, 3400) }
      }
    },
    arabic(s, t, spb, o, V) {
      const i = s % 16, b = (s >> 4) % 4, T = V.tr, alt = V.alt
      let x: Dest | null
      if ((x = o('kick')) && i % 4 === 0) kick(t, 0.92, x)
      if ((x = o('clap')) && (i === 4 || i === 12)) clap(t, 0.2, x)
      if ((x = o('perc'))) {
        if (i === 0 || i === 8 || (alt && i === 11)) conga(t, 105, 0.32, x, 0.35)
        if (i === 2 || i === 6 || i === 12) tek(t, 0.22, x)
        if (i === 5 || i === 10 || i === 14) tek(t, 0.08, x)
        if (s % 64 >= 60) tek(t, 0.12 + (s % 64 - 60) * 0.03, x)
      }
      if ((x = o('hats'))) { if (i % 2) noiseHit(t, 'bandpass', 9000, 1.4, 0.07, 0.07, x); if (i % 4 === 2) hat(t, 0.1, x) }
      if ((x = o('bass')) && i % 4 === 2) bass(t, (b === 3 ? 43 : (i === 14 ? 39 : 38)) + T, spb * 1.7, 0.3, x, 430)
      if ((x = o('pad')) && i === 0) pad(t, (b === 2 ? [50, 58, 62] : [50, 57, 62]).map(m => m + T), spb * 16, 0.028, x)
      if ((x = o('lead'))) { const n = HIJAZ[s % 64]; if (n) lead(t, n[1] + T + (alt && b >= 2 ? 12 : 0), n[2] * spb, 0.075, x) }
    },
    tech(s, t, spb, o, V) {
      const i = s % 16, b = (s >> 4) % 4, T = V.tr, alt = V.alt
      let x: Dest | null
      if ((x = o('kick')) && i % 4 === 0) kick(t, 1, x, true)
      if ((x = o('clap')) && (i === 4 || i === 12)) clap(t, 0.3, x)
      if ((x = o('hats'))) { if (i % 4 === 2) hat(t, 0.16, x, true); if (i % 2) hat(t, 0.06, x); shaker(t, 0.035, x) }
      if ((x = o('perc'))) { if (alt ? (i === 3 || i === 9 || i === 14) : (i === 7 || i === 10)) rim(t, 0.09, x); if (b === 3 && (i === 13 || i === 15)) conga(t, 170, 0.2, x, 0.2) }
      if ((x = o('bass'))) {
        const r = 41 + T
        if (alt) { if (i % 4 === 1) bass(t, r, spb * 0.6, 0.26, x, 360, 7); if (i % 4 === 3) bass(t, r + 12, spb * 0.5, 0.18, x, 420, 7); if (i === 10 && b % 2) bass(t, r + 3, spb, 0.24, x, 380, 7) }
        else { if (i % 4 === 2) bass(t, (b === 3 && i === 14) ? r + 3 : r, spb * 0.9, 0.34, x, 380, 7); if (i % 4 === 3) bass(t, r, spb * 0.5, 0.2, x, 360, 7) }
      }
      if ((x = o('keys')) && i === 10 && b % 2) stab(t, [53, 56, 60, 63].map(m => m + T), spb * 1.2, 0.055, x, 1400)
    },
  }

  /* ======================================================
     SEQUENCERS (16th-note steps, scheduled ~120 ms ahead)
     ====================================================== */
  const mkSeq = (len: number, fn: Seq['fn']): Seq => ({ len, fn, on: false, bpm: 122, swing: 0, step: 0, next: 0 })
  const SEQS: Seq[] = []
  function tick() {
    if (!A) return
    const now = A.ctx.currentTime
    SEQS.forEach(q => {
      if (!q.on) return
      const spb = 60 / q.bpm / 4
      if (q.next < now - 0.25) q.next = now + 0.02 // recover after tab throttling
      while (q.next < now + 0.12) {
        const sw = (q.step % 2) ? q.swing * spb : 0
        q.fn(q.step, q.next + sw, spb)
        q.next += spb; q.step = (q.step + 1) % q.len
      }
    })
  }
  function seqPos(q: Seq) { if (!A || !q.on) return q.step; const spb = 60 / q.bpm / 4; return ((q.step - (q.next - A.ctx.currentTime) / spb) % q.len + q.len) % q.len }
  let beat = 0
  function pulseAt(t: number) { if (A) later(() => { beat = 1 }, Math.max(0, (t - A.ctx.currentTime) * 1000)) }

  /* ---------- decks ---------- */
  let MASTER = 0
  const DK: DeckState[] = [0, 1].map(n => {
    const d: DeckState = { track: n === 0 ? 0 : 2, tempo: 0, synced: false, played: 0, seq: mkSeq(64, () => {}) }
    d.seq.fn = (s, t, spb) => {
      const L = LIB[d.track]
      GEN[L.g](s, t, spb, () => X.ch[n].in, L)
      if (s % 4 === 0) pulseAt(t)
    }
    d.seq.bpm = LIB[d.track].bpm; d.seq.swing = SWING[LIB[d.track].g]
    SEQS.push(d.seq)
    return d
  })
  const deckBpm = (n: number) => LIB[DK[n].track].bpm * (1 + DK[n].tempo / 100)
  function matchTo(f: number, l: number) {
    DK[f].seq.bpm = DK[l].seq.bpm
    DK[f].tempo = (DK[l].seq.bpm / LIB[DK[f].track].bpm - 1) * 100
  }
  function align(f: number) { const l = DK[1 - f].seq, q = DK[f].seq; q.step = l.step % q.len; q.next = l.next }
  function setTempo(n: number, p: number) {
    DK[n].tempo = clamp(p, -8, 8); DK[n].seq.bpm = deckBpm(n)
    if (DK[1 - n].synced || DK[n].synced) matchTo(1 - n, n)
    setDelayTime(); refreshDecks()
  }
  function toggleSync(n: number) {
    const d = DK[n]
    if (d.synced) { d.synced = false; refreshDecks(); return }
    d.synced = true; MASTER = 1 - n
    matchTo(n, 1 - n)
    if (d.seq.on && DK[1 - n].seq.on) align(n)
    setDelayTime(); refreshDecks()
  }
  function loadTrack(n: number, idx: number) {
    const d = DK[n]; d.track = idx; d.played = 0
    d.seq.swing = SWING[LIB[idx].g]
    if (d.synced) matchTo(n, 1 - n); else { d.tempo = 0; d.seq.bpm = deckBpm(n) }
    if (DK[1 - n].synced) matchTo(1 - n, n)
    buildWave(n); setDelayTime(); refreshDecks()
  }
  function playDeck(n: number, play: boolean) {
    if (!initAudio() || !A) return
    const d = DK[n], q = d.seq
    if (play) {
      if (d.synced && DK[1 - n].seq.on) align(n); else q.next = A.ctx.currentTime + 0.05
      q.on = true
    } else q.on = false
    A.ch[n].deck.gain.setTargetAtTime(play ? 1 : 0, A.ctx.currentTime, 0.02)
    refreshDecks()
  }
  function cueDeck(n: number) { if (DK[n].seq.on) playDeck(n, false); DK[n].seq.step = 0; DK[n].played = 0; refreshDecks() }
  const anyOn = () => DK[0].seq.on || DK[1].seq.on

  /* hot cues: one-shots into the deck's channel */
  function hotFx(type: string, n: number) {
    if (!initAudio()) return
    const t = X.ctx.currentTime + 0.02, spb = 60 / DK[n].seq.bpm / 4, m = X.ch[n].in
    if (type === 'roll') for (let k = 0; k < 16; k++) noiseHit(t + k * spb, 'bandpass', 1800 + k * 120, 1, 0.06, 0.05 + k * 0.015, m)
    if (type === 'rise') {
      const src = noiseSrc(t, spb * 32), b = filt('bandpass', 300, 2), g = X.ctx.createGain()
      b.frequency.setValueAtTime(300, t); b.frequency.exponentialRampToValueAtTime(9000, t + spb * 32)
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.22, t + spb * 31); g.gain.linearRampToValueAtTime(0, t + spb * 32)
      src.connect(b); b.connect(g); g.connect(m)
    }
    if (type === 'impact') {
      kick(t, 1.2, m, true)
      const o = osc('sine', 60, t, t + 2); o.frequency.exponentialRampToValueAtTime(30, t + 1.6)
      const og = envGain(t, 0.005, 0.5, 1.6); o.connect(og); og.connect(m)
      noiseHit(t, 'lowpass', 5000, 0.5, 1.8, 0.18, m)
    }
    if (type === 'echo') {
      const was = { ...FX }
      FX.on = true; FX.type = 'echo'; FX.level = Math.max(0.5, FX.level); applyFx(); syncFxUI()
      later(() => { Object.assign(FX, was); applyFx(); syncFxUI() }, 60 / DK[n].seq.bpm * 2000)
    }
  }
  function scratch(speed: number, n: number) {
    if (!A || !DK[n].seq.on) return
    const a = Math.min(Math.abs(speed), 40)
    noiseHit(A.ctx.currentTime, 'bandpass', 300 + a * 90, 3, 0.05, 0.03 + a * 0.004, A.ch[n].in)
  }

  /* pause when the tab is hidden, resume when it comes back */
  let resume: [boolean, boolean] | null = null
  on(document, 'visibilitychange', () => {
    if (document.hidden) { if (anyOn()) { resume = [DK[0].seq.on, DK[1].seq.on]; playDeck(0, false); playDeck(1, false) } }
    else if (resume) { if (resume[0]) playDeck(0, true); if (resume[1]) playDeck(1, true); resume = null }
  })

  /* ======================================================
     DECK UI
     ====================================================== */
  const decks = $$('.cdj')
  const jogAngle = [0, 0], jogVel = [0, 0], dragging = [false, false]
  const wave: number[][][] = [], overview: number[][] = []
  function seeded(seed: number) { return () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280 } }
  function buildWave(n: number) {
    const tr = DK[n].track, r = seeded(tr * 7 + 11), arr: number[][] = [], g = LIB[tr].g
    for (let s = 0; s < 64 * 6; s++) {
      const st = (s / 6) | 0, i = st % 16, ph = (s % 6) / 6
      const low = i % 4 === 0 ? (1 - ph) * 0.95 : 0.1 + r() * (g === 'tech' ? 0.25 : 0.12)
      const mid = 0.18 + r() * 0.38 + (i % 4 === 2 ? 0.15 : 0) + (g === 'latin' || g === 'arabic' ? 0.08 : 0)
      const hi = 0.15 + r() * (g === 'tech' ? 0.55 : 0.4)
      arr.push([low, mid, hi])
    }
    wave[n] = arr
    const ov: number[] = [], r2 = seeded(tr * 5 + 3)
    for (let k = 0; k < 160; k++) { const x = k / 160, e = (x < 0.08 ? x / 0.08 : x > 0.92 ? (1 - x) / 0.08 : 1) * (x > 0.45 && x < 0.55 ? 0.45 : 1); ov.push(e * (0.55 + r2() * 0.45)) }
    overview[n] = ov
  }
  function setupCanvas(cv: HTMLCanvasElement) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2), r = cv.getBoundingClientRect()
    const w = Math.max(10, Math.round(r.width * dpr)), h = Math.max(10, Math.round(r.height * dpr))
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h }
    return cv.getContext('2d')!
  }
  function drawDeck(n: number, pos: number) {
    const dk = decks[n]; if (!dk) return
    const cv = $<HTMLCanvasElement>('.scr-wave canvas', dk), ctx = setupCanvas(cv), W = cv.width, H = cv.height
    ctx.clearRect(0, 0, W, H)
    const arr = wave[n], cols = arr.length, pxPer = W / 96, start = pos * 6 - 48, bw = Math.max(1, pxPer - 0.5), mid = H / 2
    for (let x = 0; x < 96; x++) {
      let idx = Math.floor(start + x); idx = ((idx % cols) + cols) % cols
      const v = arr[idx], cx = x * pxPer
      ctx.globalAlpha = (start + x) < pos * 6 ? 1 : 0.55
      ctx.fillStyle = '#fd550a'; const a = v[0] * H * 0.46; ctx.fillRect(cx, mid - a, bw, a * 2)
      ctx.fillStyle = '#e0f354'; const m = v[1] * H * 0.3; ctx.fillRect(cx, mid - m, bw, m * 2)
      ctx.fillStyle = '#f3efe6'; const h = v[2] * H * 0.16; ctx.fillRect(cx, mid - h, bw, h * 2)
    }
    ctx.globalAlpha = 1; ctx.fillStyle = 'rgba(255,255,255,.35)'
    for (let g = 0; g < 96; g++) { if (Math.floor(start + g) % 24 === 0) ctx.fillRect(g * pxPer, 0, 1, H * 0.14) }
    const ocv = $<HTMLCanvasElement>('.ov canvas', dk), o = setupCanvas(ocv), OW = ocv.width, OH = ocv.height, ov = overview[n]
    o.clearRect(0, 0, OW, OH)
    const prog = (DK[n].played / 384) % 1, ow = OW / ov.length
    for (let k = 0; k < ov.length; k++) { o.fillStyle = k / ov.length < prog ? '#fd550a' : '#5b5f63'; const hh = ov[k] * OH; o.fillRect(k * ow, OH - hh, Math.max(1, ow - 0.6), hh) }
    o.fillStyle = '#fff'; o.fillRect(prog * OW, 0, 1.5, OH)
    const remain = Math.max(0, 384 * (1 - prog))
    $('.tm', dk).textContent = '-' + pad2((remain / 60) | 0) + ':' + pad2((remain % 60) | 0)
  }
  const loaded = $$('.ld')
  function refreshDecks() {
    decks.forEach((dk, n) => {
      const d = DK[n], L = LIB[d.track]
      $('.t', dk).textContent = L.title
      $('.a', dk).textContent = BRAND + ' · ' + GNAME[L.g].toUpperCase()
      $('.kkey', dk).textContent = 'KEY ' + L.key
      $('.bpmv', dk).textContent = d.seq.bpm.toFixed(1)
      const tp = (d.tempo >= 0 ? '+' : '') + d.tempo.toFixed(1) + '%'
      $('.tp', dk).textContent = tp; $('.tempo-read', dk).textContent = tp
      $('[data-play]', dk).classList.toggle('on', d.seq.on)
      $('[data-cue]', dk).classList.toggle('on', !d.seq.on)
      const sy = $('[data-sync]', dk); sy.classList.toggle('lit', d.synced); sy.setAttribute('aria-pressed', String(d.synced))
      $('.mst', dk).classList.toggle('off', MASTER !== n)
      $('.tempo .cap', dk).style.top = (50 + clamp(d.tempo, -8, 8) / 8 * 46) + '%'
      $('.tempo', dk).setAttribute('aria-valuenow', d.tempo.toFixed(1))
      $$('.browse .row', dk).forEach(r => { const i = Number(r.dataset.i); r.classList.toggle('cur', i === d.track); r.classList.toggle('other', i === DK[1 - n].track) })
      const ld = loaded[n]
      if (ld) {
        $('[data-ld-title]', ld).textContent = L.title
        $('[data-ld-info]', ld).textContent = GNAME[L.g] + ' · ' + d.seq.bpm.toFixed(1) + ' BPM'
        ld.classList.toggle('live', d.seq.on)
      }
    })
  }
  function setBrowse(n: number, open: boolean) {
    const dk = decks[n], scr = $('.screen', dk), b = $('[data-browse]', dk)
    scr.classList.toggle('browsing', open); b.classList.toggle('lit', open); b.setAttribute('aria-expanded', String(open))
    if (open) { const cur = $('.browse .row.cur', dk); if (cur) cur.scrollIntoView({ block: 'nearest' }) }
  }
  function dragCtl(el: HTMLElement, fn: (e: PointerEvent) => void) {
    let active = false
    on(el, 'pointerdown', e => { active = true; el.setPointerCapture(e.pointerId); fn(e); e.preventDefault() })
    on(el, 'pointermove', e => { if (active) fn(e) })
    on(el, 'pointerup', () => { active = false })
    on(el, 'pointercancel', () => { active = false })
  }

  decks.forEach((dk, n) => {
    const list = $('.blist', dk)
    list.innerHTML = LIB.map((L, i) =>
      '<button type="button" class="row" data-i="' + i + '"><span class="n">' + pad2(i + 1) + '</span><span class="tt">' + L.title +
      '</span><span class="gg">' + GSHORT[L.g] + '</span><span class="bb">' + L.bpm.toFixed(1) + '</span><span class="kk">' + L.key + '</span></button>',
    ).join('')
    $$('.row', list).forEach(r => on(r, 'click', () => { loadTrack(n, Number(r.dataset.i)); setBrowse(n, false) }))
    on($('[data-browse]', dk), 'click', () => setBrowse(n, !$('.screen', dk).classList.contains('browsing')))
    on($('[data-play]', dk), 'click', () => playDeck(n, !DK[n].seq.on))
    on($('[data-cue]', dk), 'click', () => cueDeck(n))
    on($('[data-sync]', dk), 'click', () => toggleSync(n))
    on($('[data-master]', dk), 'click', () => { MASTER = n; if (DK[n].synced) DK[n].synced = false; setDelayTime(); refreshDecks() })
    on($('[data-loop]', dk), 'click', e => (e.currentTarget as HTMLElement).classList.toggle('lit-or'))
    on($('[data-reset]', dk), 'click', () => setTempo(n, 0))
    $$('.pad', dk).forEach(p => on(p, 'pointerdown', () => {
      hotFx(p.dataset.fx ?? '', n); p.classList.add('fire'); later(() => p.classList.remove('fire'), 260)
    }))

    const jog = $('.jog', dk)
    let last = 0, lastT = 0, lastScratch = 0
    const ang = (e: PointerEvent) => { const r = jog.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI }
    on(jog, 'pointerdown', e => { dragging[n] = true; last = ang(e); lastT = performance.now(); jog.setPointerCapture(e.pointerId); e.preventDefault() })
    on(jog, 'pointermove', e => {
      if (!dragging[n]) return
      const a = ang(e); let dd = a - last; if (dd > 180) dd -= 360; if (dd < -180) dd += 360
      last = a; jogAngle[n] += dd
      const now = performance.now(), dt = Math.max(1, now - lastT); lastT = now; jogVel[n] = dd / dt * 16
      if (DK[n].seq.on) DK[n].seq.next += -dd * 0.00035 // nudge the beat like a real platter
      if (now - lastScratch > 45 && Math.abs(dd) > 1.5) { scratch(dd, n); lastScratch = now }
    })
    const end = () => { dragging[n] = false }
    on(jog, 'pointerup', end); on(jog, 'pointercancel', end)

    const tempo = $('.tempo', dk)
    dragCtl(tempo, e => { const r = tempo.getBoundingClientRect(); const p = clamp((e.clientY - r.top) / r.height, 0.04, 0.96); setTempo(n, Math.round(((p - 0.5) / 0.46) * 80) / 10) })
    on(tempo, 'keydown', e => {
      if (e.key === 'ArrowUp') { setTempo(n, DK[n].tempo - 0.1); e.preventDefault() }
      if (e.key === 'ArrowDown') { setTempo(n, DK[n].tempo + 0.1); e.preventDefault() }
    })
    on(tempo, 'dblclick', () => setTempo(n, 0))
  })
  loaded.forEach(b => on(b, 'click', () => {
    const n = Number(b.dataset.open)
    if (window.innerWidth <= 760) showPanel(n === 0 ? 0 : 2)
    setBrowse(n, true)
    decks[n].scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' })
  }))

  /* ---------- mixer ---------- */
  function knobApply(el: HTMLElement) {
    const v = Number(el.dataset.v), k = el.dataset.k, ch = el.dataset.ch
    el.style.setProperty('--rot', (v * 135) + 'deg')
    el.setAttribute('aria-valuenow', v.toFixed(2))
    if (!A) return
    const t = A.ctx.currentTime, C = ch != null ? A.ch[Number(ch)] : null
    if (k === 'trim' && C) C.trim.gain.setTargetAtTime(Math.pow(10, v * 9 / 20), t, 0.02)
    if ((k === 'hi' || k === 'mid' || k === 'low') && C) C[k].gain.setTargetAtTime(v < 0 ? v * 26 : v * 6, t, 0.02)
    if (k === 'color' && C) {
      // one-knob filter: left = low-pass, right = high-pass
      if (v < -0.02) { C.lp.frequency.setTargetAtTime(20000 * Math.pow(0.012, -v), t, 0.02); C.hp.frequency.setTargetAtTime(10, t, 0.02) }
      else if (v > 0.02) { C.hp.frequency.setTargetAtTime(20 * Math.pow(320, v), t, 0.02); C.lp.frequency.setTargetAtTime(20000, t, 0.02) }
      else { C.lp.frequency.setTargetAtTime(20000, t, 0.02); C.hp.frequency.setTargetAtTime(10, t, 0.02) }
    }
    if (k === 'master') A.master.gain.setTargetAtTime(0.2 + (v + 1) / 2 * 0.9, t, 0.02)
    if (k === 'fx') { FX.level = (v + 1) / 2 * 0.75; applyFx() }
  }
  $$('.knob').forEach(el => {
    let active = false, y0 = 0, v0 = 0, lastTap = 0
    const set = (v: number) => { el.dataset.v = String(clamp(v, -1, 1)); knobApply(el) }
    knobApply(el)
    on(el, 'pointerdown', e => {
      const now = Date.now(); if (now - lastTap < 300) set(Number(el.dataset.def)) // double-tap resets
      lastTap = now; active = true; y0 = e.clientY; v0 = Number(el.dataset.v); el.setPointerCapture(e.pointerId); e.preventDefault()
    })
    on(el, 'pointermove', e => { if (active) set(v0 + (y0 - e.clientY) / 90) })
    on(el, 'pointerup', () => { active = false })
    on(el, 'pointercancel', () => { active = false })
    on(el, 'wheel', e => { e.preventDefault(); set(Number(el.dataset.v) - e.deltaY / 600) }, { passive: false })
    on(el, 'keydown', e => {
      const d = (e.key === 'ArrowUp' || e.key === 'ArrowRight') ? 0.05 : (e.key === 'ArrowDown' || e.key === 'ArrowLeft') ? -0.05 : 0
      if (d) { set(Number(el.dataset.v) + d); e.preventDefault() }
    })
  })
  const faderVal = [0.85, 0.85]
  function faderApply(n: number) {
    const f = $(`.fader[data-ch="${n}"]`); if (!f) return
    $('.cap', f).style.top = (6 + (1 - faderVal[n]) * 88) + '%'
    f.setAttribute('aria-valuenow', faderVal[n].toFixed(2))
    if (A) A.ch[n].fader.gain.setTargetAtTime(Math.pow(faderVal[n], 2), A.ctx.currentTime, 0.02)
  }
  $$('.fader').forEach(f => {
    const n = Number(f.dataset.ch)
    dragCtl(f, e => { const r = f.getBoundingClientRect(); faderVal[n] = clamp(1 - ((e.clientY - r.top) / r.height - 0.06) / 0.88, 0, 1); faderApply(n) })
    on(f, 'keydown', e => {
      if (e.key === 'ArrowUp') faderVal[n] = clamp(faderVal[n] + 0.05, 0, 1)
      else if (e.key === 'ArrowDown') faderVal[n] = clamp(faderVal[n] - 0.05, 0, 1)
      else return
      e.preventDefault(); faderApply(n)
    })
    faderApply(n)
  })
  const xf = $('.xfader')
  function xfApply() { $('.cap', xf).style.left = (8 + (XF + 1) / 2 * 84) + '%'; xf.setAttribute('aria-valuenow', XF.toFixed(2)); applyXf() }
  dragCtl(xf, e => { const r = xf.getBoundingClientRect(); XF = clamp(((e.clientX - r.left) / r.width - 0.08) / 0.84 * 2 - 1, -1, 1); if (Math.abs(XF) < 0.04) XF = 0; xfApply() })
  on(xf, 'keydown', e => {
    if (e.key === 'ArrowLeft') XF = clamp(XF - 0.1, -1, 1)
    else if (e.key === 'ArrowRight') XF = clamp(XF + 0.1, -1, 1)
    else return
    e.preventDefault(); xfApply()
  })
  on(xf, 'dblclick', () => { XF = 0; xfApply() })
  xfApply()
  function syncFxUI() {
    $$('[data-fxsel]').forEach(b => b.classList.toggle('lit', b.dataset.fxsel === FX.type))
    $('[data-fx-on]').classList.toggle('lit-or', FX.on)
    $('[data-fx-name]').textContent = 'BEAT FX · ' + FX.type.toUpperCase()
    $('[data-fx-beat]').textContent = FX.type === 'echo' ? '3/4' : '2.6s'
  }
  $$('[data-fxsel]').forEach(b => on(b, 'click', () => { FX.type = b.dataset.fxsel === 'reverb' ? 'reverb' : 'echo'; applyFx(); syncFxUI() }))
  on($('[data-fx-on]'), 'click', () => { initAudio(); FX.on = !FX.on; applyFx(); syncFxUI() })
  syncFxUI()

  /* ---------- mobile booth tabs + fit scaling ---------- */
  const boothScale = $('[data-booth-scale]'), rig = $('[data-booth-rig]'), panels = $$('.slot-panel'), tabs = $$('.booth-tabs button')
  function showPanel(i: number) {
    panels.forEach((p, k) => p.classList.toggle('on', k === i))
    tabs.forEach((t, k) => t.classList.toggle('on', k === i))
    fitBooth()
  }
  tabs.forEach(t => on(t, 'click', () => showPanel(Number(t.dataset.tab))))
  {
    let x0: number | null = null, y0 = 0
    on(rig, 'touchstart', e => {
      if ((e.target as Element).closest('.knob,.fader,.xfader,.jog,.tempo,button,.browse')) { x0 = null; return }
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY
    }, { passive: true })
    on(rig, 'touchend', e => {
      if (x0 == null || window.innerWidth > 760) return
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        const cur = panels.findIndex(p => p.classList.contains('on'))
        showPanel(clamp(cur + (dx < 0 ? 1 : -1), 0, 2))
      }
    }, { passive: true })
  }
  function fitBooth() {
    const W = boothScale.clientWidth
    if (window.innerWidth > 760) {
      rig.style.transform = ''
      panels.forEach(p => { p.style.height = ''; (p.firstElementChild as HTMLElement).style.transform = '' })
      const s = Math.min(1, W / rig.scrollWidth)
      rig.style.transform = 'scale(' + s + ')'
      boothScale.style.height = (rig.offsetHeight * s) + 'px'
    } else {
      boothScale.style.height = ''
      panels.forEach(p => {
        const u = p.firstElementChild as HTMLElement, uw = u.offsetWidth, uh = u.offsetHeight
        const s = Math.min(uw > 320 ? 1.05 : 1.22, (W - 4) / uw)
        u.style.transform = 'scale(' + s + ')'; u.style.transformOrigin = 'top center'
        p.style.height = (uh * s) + 'px'
      })
    }
  }
  on(window, 'resize', fitBooth)

  /* ======================================================
     ANIMATION LOOP
     ====================================================== */
  const meters = $$('.meter'), buf = new Uint8Array(128), fbuf = new Uint8Array(128)
  let lastFrame = performance.now(), visible = true, raf = 0
  // `visible` pauses drawing while the booth is off-screen.
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => { visible = es[0].isIntersecting }) : null
  io?.observe(root)
  // Flags <html> while the deck/mixer hardware is above the bottom 100px of the
  // screen, so the floating WhatsApp button can step aside on phones instead of
  // covering controls (see .wa-float in globals.css).
  const hwIo = 'IntersectionObserver' in window
    ? new IntersectionObserver(es => {
      document.documentElement.classList.toggle('booth-in-view', es[0].isIntersecting)
    }, { rootMargin: '0px 0px -100px 0px' })
    : null
  hwIo?.observe(boothScale)
  function frame(now: number) {
    const dt = Math.min(64, now - lastFrame) / 1000; lastFrame = now
    beat *= Math.pow(0.02, dt)
    let lvl = 0
    if (A && anyOn()) { A.an.getByteFrequencyData(fbuf); lvl = (fbuf[2] + fbuf[3] + fbuf[4]) / 765 }
    root.style.setProperty('--beat', Math.max(beat * 0.8, lvl * 0.5).toFixed(3))
    if (visible) {
      decks.forEach((dk, n) => {
        const d = DK[n]
        if (d.seq.on) { if (!dragging[n]) jogAngle[n] += dt * 200 * (d.seq.bpm / 122); d.played += dt }
        else if (!dragging[n]) { jogVel[n] *= 0.9; jogAngle[n] += jogVel[n] }
        const rot = 'rotate(' + jogAngle[n].toFixed(1) + 'deg)'
        $('.rot', dk).style.transform = rot; $('.center', dk).style.transform = rot
        drawDeck(n, seqPos(d.seq))
      })
      meters.forEach((m, n) => {
        let peak = 0
        if (A && DK[n].seq.on) { A.ch[n].an.getByteTimeDomainData(buf); for (let i = 0; i < buf.length; i++) { const a = Math.abs(buf[i] - 128); if (a > peak) peak = a } }
        const lit = Math.round(peak / 128 * 15 * 1.25)
        Array.from(m.children).forEach((led, i) => led.classList.toggle('on', i < lit))
      })
    }
    raf = requestAnimationFrame(frame)
  }
  buildWave(0); buildWave(1); refreshDecks()
  raf = requestAnimationFrame(() => { fitBooth(); raf = requestAnimationFrame(frame) })
  on(window, 'load', fitBooth)
  // Web fonts change the booth's measured size; refit once they're ready.
  void document.fonts?.ready.then(() => { if (!ac.signal.aborted) fitBooth() })

  /* ---------- teardown ---------- */
  return () => {
    ac.abort()
    cancelAnimationFrame(raf)
    io?.disconnect()
    hwIo?.disconnect()
    document.documentElement.classList.remove('booth-in-view')
    timeouts.forEach(clearTimeout)
    if (tickTimer) clearInterval(tickTimer)
    SEQS.forEach(q => { q.on = false })
    if (A) void A.ctx.close()
    A = null
  }
}
