'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

type Letter = 'A' | 'B'

const DECK_FREQ: Record<Letter, number> = { A: 110, B: 98 }
const DECK_LEVEL = 0.25
const LOOKAHEAD_S = 0.1 // how far ahead beats are scheduled
const TICK_MS = 25 // how often the scheduler runs

interface DeckAudio {
  osc: OscillatorNode
  master: GainNode
  timer: ReturnType<typeof setInterval>
}

/** Gain for a deck given the crossfader position (0 = full A, 100 = full B). */
function faderGain(letter: Letter, fader: number) {
  return DECK_LEVEL * (letter === 'A' ? 1 - fader / 100 : fader / 100)
}

export default function SimulatorClient() {
  const ctxRef = useRef<AudioContext | null>(null)
  const audioRef = useRef<Record<Letter, DeckAudio | null>>({ A: null, B: null })
  // The scheduler reads tempo and fader from refs so changes apply to the running loop.
  const bpmRef = useRef<Record<Letter, number>>({ A: 128, B: 124 })
  const faderRef = useRef(0)

  const [bpm, setBpm] = useState<Record<Letter, number>>({ A: 128, B: 124 })
  const [playing, setPlaying] = useState<Record<Letter, boolean>>({ A: false, B: false })
  const [crossfader, setCrossfader] = useState(0)

  const faderLabel = crossfader < 45 ? 'Deck A' : crossfader > 55 ? 'Deck B' : 'Center blend'

  function getCtx() {
    if (!ctxRef.current) {
      const Ctor = window.AudioContext
        || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      ctxRef.current = new Ctor()
    }
    // Browsers (notably iOS Safari) may start or leave the context suspended.
    if (ctxRef.current.state === 'suspended') void ctxRef.current.resume()
    return ctxRef.current
  }

  function startDeck(letter: Letter) {
    const ctx = getCtx()
    const master = ctx.createGain()
    master.gain.value = 0.0001
    master.connect(ctx.destination)

    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.value = DECK_FREQ[letter]
    const beatGain = ctx.createGain()
    beatGain.gain.value = 0.02
    osc.connect(beatGain)
    beatGain.connect(master)
    osc.start()

    // Schedule each beat just ahead of time using the current tempo, so the
    // loop runs indefinitely and BPM changes are heard on the next beat.
    let nextBeat = ctx.currentTime + 0.05
    const schedule = () => {
      while (nextBeat < ctx.currentTime + LOOKAHEAD_S) {
        const beatLen = 60 / bpmRef.current[letter]
        beatGain.gain.setValueAtTime(0.55, nextBeat)
        beatGain.gain.exponentialRampToValueAtTime(0.02, nextBeat + beatLen * 0.4)
        nextBeat += beatLen
      }
    }
    schedule()

    master.gain.linearRampToValueAtTime(
      Math.max(0.0001, faderGain(letter, faderRef.current)),
      ctx.currentTime + 0.3,
    )
    audioRef.current[letter] = { osc, master, timer: setInterval(schedule, TICK_MS) }
  }

  function stopDeck(letter: Letter, fadeOut = true) {
    const deck = audioRef.current[letter]
    if (!deck) return
    audioRef.current[letter] = null
    clearInterval(deck.timer)
    const ctx = ctxRef.current
    if (fadeOut && ctx) {
      deck.master.gain.cancelScheduledValues(ctx.currentTime)
      deck.master.gain.setValueAtTime(deck.master.gain.value, ctx.currentTime)
      deck.master.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.2)
      deck.osc.stop(ctx.currentTime + 0.25)
    } else {
      deck.osc.stop()
    }
  }

  function toggleDeck(letter: Letter) {
    if (audioRef.current[letter]) stopDeck(letter)
    else startDeck(letter)
    const nowPlaying = audioRef.current[letter] !== null
    setPlaying(p => ({ ...p, [letter]: nowPlaying }))
  }

  function updateBpm(letter: Letter, val: number) {
    bpmRef.current[letter] = val
    setBpm(b => ({ ...b, [letter]: val }))
  }

  function handleCrossfader(val: number) {
    faderRef.current = val
    setCrossfader(val)
    const ctx = ctxRef.current
    if (!ctx) return
    for (const letter of ['A', 'B'] as const) {
      const deck = audioRef.current[letter]
      if (!deck) continue
      deck.master.gain.cancelScheduledValues(ctx.currentTime)
      deck.master.gain.setTargetAtTime(Math.max(0.0001, faderGain(letter, val)), ctx.currentTime, 0.02)
    }
  }

  // Stop all audio when the user leaves the page.
  useEffect(() => {
    const audio = audioRef.current
    return () => {
      for (const letter of ['A', 'B'] as const) {
        const deck = audio[letter]
        if (deck) {
          clearInterval(deck.timer)
          deck.osc.stop()
          audio[letter] = null
        }
      }
      void ctxRef.current?.close()
      ctxRef.current = null
    }
  }, [])

  return (
    <>
      {/* Hero */}
      <section className="border-b border-line pt-16 pb-14 relative overflow-hidden">
        {/* Background glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[20%] -right-[5%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(255,61,130,0.18),transparent_65%)]"
        />

        <div className="site-container relative">
          {/* Breadcrumb */}
          <p className="font-mono text-[0.75rem] text-ink-dim mb-6 tracking-wider">
            <Link
              href="/"
              className="text-ink-dim no-underline transition-colors duration-150 hover:text-gold"
            >
              Home
            </Link>
            <span className="mx-1.5">/</span>
            <span>DJ Simulator</span>
          </p>

          {/* Readout badge */}
          <span className="readout">Free · Browser-Based</span>

          {/* H1 */}
          <h1 className="font-display text-[clamp(2.2rem,4.5vw,3.8rem)] font-black uppercase leading-[1.05] tracking-tight text-ink my-5">
            DJ Simulator
          </h1>

          {/* Subtitle */}
          <p className="font-body text-[1.1rem] text-ink-dim max-w-[640px] leading-relaxed">
            Two decks, a crossfader and adjustable tempo — no equipment needed. Tap play on both decks, adjust the tempo, then use the crossfader to blend.
          </p>
        </div>
      </section>

      {/* Simulator */}
      <section className="py-16">
        <div className="site-container">
          <div className="rounded-[14px] p-6 border border-line bg-void">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
              {(['A', 'B'] as const).map(letter => (
                <DeckPanel
                  key={letter}
                  letter={letter}
                  bpm={bpm[letter]}
                  playing={playing[letter]}
                  onToggle={() => toggleDeck(letter)}
                  onBpmChange={v => updateBpm(letter, v)}
                />
              ))}
            </div>

            {/* Crossfader */}
            <div className="text-center mt-4">
              <label htmlFor="crossfader" className="block font-mono text-[0.78rem] uppercase tracking-widest text-ink-dim mb-2">
                <span className="sr-only">Crossfader: </span>{faderLabel}
              </label>
              <input
                type="range" id="crossfader" min={0} max={100} value={crossfader}
                onChange={e => handleCrossfader(Number(e.target.value))}
                className="w-full max-w-sm accent-gold"
              />
            </div>
            <p className="mt-5 text-[0.82rem] text-ink-dim text-center">
              Demo loops are synthesized in-browser for this free tool — practice tempo and crossfader technique here, then bring real tracks to class.
            </p>
          </div>
        </div>
      </section>

      {/* Tips */}
      <section className="py-16 border-t border-line bg-plum">
        <div className="site-container grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-[14px] p-7 border border-line bg-plum2">
            <span className="font-mono text-[0.72rem] text-cyan uppercase tracking-widest">Tip</span>
            <h3 className="font-display text-[1.15rem] mt-3 mb-2 text-ink">Match tempo before you blend</h3>
            <p className="text-[0.92rem] text-ink-dim">Start both decks at the same BPM before moving the crossfader — that&apos;s the difference between a clean blend and a train wreck.</p>
          </div>
          <div className="rounded-[14px] p-7 border border-line bg-plum2">
            <span className="font-mono text-[0.72rem] text-cyan uppercase tracking-widest">Next step</span>
            <h3 className="font-display text-[1.15rem] mt-3 mb-2 text-ink">Check your key compatibility</h3>
            <p className="text-[0.92rem] text-ink-dim">Once tempo feels natural, head to the BPM &amp; Key Calculator to plan a full transition.</p>
            <Link href="/tools"
              className="font-display inline-flex mt-4 items-center border border-line text-ink text-[0.85rem] uppercase tracking-widest px-5 py-3 rounded-full hover:border-gold hover:text-gold transition-colors">
              Open DJ Tools
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

/* ─── Deck panel ──────────────────────────────────────── */
function DeckPanel({ letter, bpm, playing, onToggle, onBpmChange }: {
  letter: Letter
  bpm: number
  playing: boolean
  onToggle: () => void
  onBpmChange: (v: number) => void
}) {
  const beatSeconds = 60 / bpm
  return (
    <div className="rounded-[12px] p-5 border border-line bg-plum">
      <h4 className="font-mono text-[0.85rem] text-gold uppercase mb-3">Deck {letter}</h4>
      {/* Waveform — pulses at the deck's tempo */}
      <div className="flex items-end gap-[3px] h-[80px] mb-4" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm h-full origin-bottom bg-[linear-gradient(180deg,var(--color-gold),var(--color-magenta))]"
            style={{
              animation: playing ? `pulse ${beatSeconds * 2}s ease-in-out ${(i * beatSeconds) / 6}s infinite` : 'none',
              transform: playing ? undefined : 'scaleY(0.3)',
            }}
          />
        ))}
      </div>
      {/* Controls */}
      <div className="flex gap-3 mb-4">
        <button
          type="button"
          onClick={onToggle}
          aria-pressed={playing}
          className="flex-1 rounded-lg py-3 border border-line bg-plum2 font-mono text-[0.8rem] text-ink transition hover:border-gold"
        >
          {playing ? 'Pause' : 'Play'} <span className="sr-only">Deck {letter}</span>
        </button>
      </div>
      {/* BPM */}
      <div>
        <label htmlFor={`bpm${letter}`} className="font-mono flex justify-between text-[0.78rem] text-ink-dim mb-2 uppercase tracking-wider">
          <span>Tempo</span>
          <span>{bpm} BPM</span>
        </label>
        <input
          id={`bpm${letter}`}
          type="range" min={90} max={150} value={bpm}
          onChange={e => onBpmChange(Number(e.target.value))}
          className="w-full accent-gold"
        />
      </div>
    </div>
  )
}
