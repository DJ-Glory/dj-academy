'use client'

import Link from 'next/link'
import { useState } from 'react'

const CAMELOT_KEYS = Array.from({ length: 12 }, (_, i) => i + 1).flatMap(n => [`${n}A`, `${n}B`])
const MIN_BPM = 40
const MAX_BPM = 250

/** True when two Camelot numbers sit next to each other on the wheel (12 wraps to 1). */
function isAdjacent(numA: number, numB: number) {
  const d = Math.abs(numA - numB)
  return d === 1 || d === 11
}

function isValidBpm(bpm: number) {
  return Number.isFinite(bpm) && bpm >= MIN_BPM && bpm <= MAX_BPM
}

interface Result {
  diff: string
  pctShift: string
  dir: string
  compatText: string
  compatColor: string
  suggestion: string
}

function calcTransition(bpmA: string, bpmB: string, keyA: string, keyB: string): Result | null {
  const a = parseFloat(bpmA), b = parseFloat(bpmB)
  if (!isValidBpm(a) || !isValidBpm(b) || !keyA || !keyB) return null

  const diff     = (b - a).toFixed(1)
  const pctShift = (((b - a) / a) * 100).toFixed(1)
  const dir      = b > a ? '(speed up)' : b < a ? '(slow down)' : '(no change)'

  const numA = parseInt(keyA), letA = keyA.slice(-1)
  const numB = parseInt(keyB), letB = keyB.slice(-1)
  let compatText  = 'Risky — clash ho sakta hai, filter/EQ se transition karo.'
  let compatColor = 'text-magenta'
  if (keyA === keyB) {
    compatText = 'Perfect match — direct blend karo.'
    compatColor = 'text-cyan'
  } else if (letA === letB && isAdjacent(numA, numB)) {
    compatText = 'Compatible — adjacent key, smooth mix hoga.'
    compatColor = 'text-cyan'
  } else if (numA === numB && letA !== letB) {
    compatText = 'Compatible — relative major/minor, energy shift ke liye accha.'
    compatColor = 'text-cyan'
  }

  const absDiff = Math.abs(parseFloat(diff))
  const suggestion = absDiff <= 3
    ? '16-bar intro blend, direct beatmatch'
    : absDiff <= 8
    ? 'Gradual tempo nudge over 32 bars, then EQ swap'
    : 'Filter/echo-out transition — tempo gap too large for a clean blend'

  return { diff, pctShift, dir, compatText, compatColor, suggestion }
}

export default function ToolsClient() {
  const [bpmA, setBpmA] = useState('')
  const [bpmB, setBpmB] = useState('')
  const [keyA, setKeyA] = useState('')
  const [keyB, setKeyB] = useState('')
  const [result, setResult] = useState<Result | null>(null)
  const [error, setError]   = useState('')

  function handleCalc() {
    if (!bpmA || !bpmB || !keyA || !keyB) {
      setError('Dono tracks ka BPM aur Camelot Key bharo.')
      setResult(null)
      return
    }
    const res = calcTransition(bpmA, bpmB, keyA, keyB)
    if (!res) {
      setError(`BPM ${MIN_BPM} aur ${MAX_BPM} ke beech hona chahiye.`)
      setResult(null)
      return
    }
    setError('')
    setResult(res)
  }

  const inputCls = 'w-full bg-void font-body rounded-lg px-4 py-3 text-[0.95rem] mb-5 border border-line text-ink outline-none focus:border-gold transition-colors'
  const labelCls  = 'block font-mono text-[0.78rem] uppercase tracking-widest text-ink-dim mb-2'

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
            <span>DJ Tools</span>
          </p>

          {/* Readout badge */}
          <span className="readout">Free Tools</span>

          {/* H1 */}
          <h1 className="font-display text-[clamp(2.2rem,4.5vw,3.8rem)] font-black uppercase leading-[1.05] tracking-tight text-ink my-5">
            BPM &amp; Key Calculator
          </h1>

          {/* Subtitle */}
          <p className="font-body text-[1.1rem] text-ink-dim max-w-[600px] leading-relaxed">
            Drop in two tracks&apos; BPM and Camelot key to get an instant compatibility read and a suggested transition.
          </p>
        </div>
      </section>

      {/* Tool */}
      <section className="py-16">
        <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Calculator */}
          <div className="bg-plum rounded-[14px] p-8 border border-line">
            <h3 className="font-display text-[1.1rem] text-ink mb-5">Track A</h3>
            <label htmlFor="bpmA" className={labelCls}>BPM</label>
            <input type="number" inputMode="decimal" min={MIN_BPM} max={MAX_BPM} step="0.1" id="bpmA" placeholder="e.g. 124" value={bpmA} onChange={e => setBpmA(e.target.value)}
              className={inputCls} />
            <label htmlFor="keyA" className={labelCls}>Camelot Key</label>
            <select id="keyA" value={keyA} onChange={e => setKeyA(e.target.value)} className={inputCls}>
              <option value="">Select key</option>
              {CAMELOT_KEYS.map(k => <option key={k} value={k}>{k}</option>)}
            </select>

            <h3 className="font-display text-[1.1rem] text-ink mb-5 mt-2">Track B</h3>
            <label htmlFor="bpmB" className={labelCls}>BPM</label>
            <input type="number" inputMode="decimal" min={MIN_BPM} max={MAX_BPM} step="0.1" id="bpmB" placeholder="e.g. 128" value={bpmB} onChange={e => setBpmB(e.target.value)}
              className={inputCls} />
            <label htmlFor="keyB" className={labelCls}>Camelot Key</label>
            <select id="keyB" value={keyB} onChange={e => setKeyB(e.target.value)} className={inputCls}>
              <option value="">Select key</option>
              {CAMELOT_KEYS.map(k => <option key={k} value={k}>{k}</option>)}
            </select>

            <button onClick={handleCalc}
              className="font-display inline-flex items-center justify-center bg-gold text-on-gold text-[0.85rem] uppercase tracking-widest px-7 py-4 rounded-full font-bold transition hover:shadow-[0_0_0_4px_rgba(255,182,39,0.25)] mt-1">
              Calculate
            </button>

            {/* Error */}
            {error && <p role="alert" className="text-magenta mt-4 text-sm">{error}</p>}

            {/* Result */}
            {result && (
              <div className="bg-void font-mono mt-5 rounded-[10px] p-5 border border-cyan">
                <div className="text-gold text-[2rem]">
                  {parseFloat(result.diff) > 0 ? '+' : ''}{result.diff} BPM
                </div>
                <p className="text-sm text-ink-dim mt-1">Tempo shift: {result.pctShift}% {result.dir}</p>
                <p className={`text-sm mt-3 ${result.compatColor}`}>Key compatibility: {result.compatText}</p>
                <p className="text-sm text-ink-dim mt-3">Suggested move: {result.suggestion}.</p>
              </div>
            )}
          </div>

          {/* Info cards */}
          <div className="space-y-5">
            <div className="bg-plum rounded-[14px] p-7 border border-line">
              <span className="font-mono text-[0.72rem] text-cyan uppercase tracking-widest">How it works</span>
              <h3 className="font-display text-[1.1rem] text-ink mt-3 mb-3">Reading the result</h3>
              <p className="text-[0.92rem] text-ink-dim">
                The tempo shift shows how much you&apos;d need to nudge Track A&apos;s pitch to match Track B. Key compatibility uses the Camelot wheel — same key, adjacent numbers with the same letter (12 wraps round to 1), or same number with a different letter are all safe combinations.
              </p>
            </div>
            <div className="bg-plum rounded-[14px] p-7 border border-line">
              <span className="font-mono text-[0.72rem] text-cyan uppercase tracking-widest">Next step</span>
              <h3 className="font-display text-[1.1rem] text-ink mt-3 mb-3">Practice it live</h3>
              <p className="text-[0.92rem] text-ink-dim mb-4">Once you know the numbers, try the actual blend in the free simulator.</p>
              <Link href="/simulator"
                className="font-display inline-flex items-center border border-line text-ink text-[0.85rem] uppercase tracking-widest px-5 py-3 rounded-full hover:border-gold hover:text-gold transition-colors">
                Open DJ Simulator
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
