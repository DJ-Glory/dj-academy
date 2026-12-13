'use client'

import { useEffect, useRef } from 'react'
import { JetBrains_Mono } from 'next/font/google'
import { mountBooth } from './engine'
import './booth.css'

const boothMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-booth-mono',
  display: 'swap',
})

const BRAND = 'AFFECTION'

const PADS = [
  { fx: 'roll', key: 'A', label: 'ROLL', color: '#fd550a' },
  { fx: 'rise', key: 'B', label: 'RISE', color: '#e0f354' },
  { fx: 'impact', key: 'C', label: 'IMPACT', color: '#1aa37f' },
  { fx: 'echo', key: 'D', label: 'ECHO', color: '#f3efe6' },
]

function Screws() {
  return (
    <>
      <span className="screw s-tl" /><span className="screw s-tr" />
      <span className="screw s-bl" /><span className="screw s-br" />
    </>
  )
}

function Knob({ k, label, ch, v = 0, color = false, aria }: {
  k: string
  label: string
  ch?: number
  v?: number
  color?: boolean
  aria: string
}) {
  return (
    <div className="knob-w">
      <div
        className={`knob${color ? ' color' : ''}`}
        tabIndex={0}
        role="slider"
        aria-label={aria}
        aria-valuemin={-1}
        aria-valuemax={1}
        aria-valuenow={v}
        data-k={k}
        data-ch={ch}
        data-v={v}
        data-def={v}
      >
        <span className="ticks" /><span className="body" />
      </div>
      <span className="silk">{label}</span>
    </div>
  )
}

/** Initial values match the tracks the engine loads on decks 1 and 2. */
const DECK_INIT = [
  { title: 'Sunset Ritual', genre: 'AFRO HOUSE', bpm: '122.0', key: '8A' },
  { title: 'Calle Pune', genre: 'LATIN HOUSE', bpm: '124.0', key: '7A' },
]

function Deck({ n }: { n: 0 | 1 }) {
  const num = n + 1
  const init = DECK_INIT[n]
  return (
    <div className="unit cdj" data-deck={n}>
      <Screws />
      <div className="topbar">
        <div className="hw-row">
          <button type="button" className="hwbtn" tabIndex={-1}>Source</button>
          <button type="button" className="hwbtn" data-browse aria-label={`Browse tracks on deck ${num}`}>Browse</button>
          <button type="button" className="hwbtn" tabIndex={-1}>Tag</button>
        </div>
        <span className="brandline"><b>{BRAND}</b> · DECK {num}</span>
      </div>
      <div className="screen">
        <div className="scr-top">
          <span className="deckno">DECK {num}</span>
          <span className={`mst${n === 0 ? '' : ' off'}`}>MASTER</span>
          <span>QUANTIZE</span>
          <span className="kkey">KEY {init.key}</span>
        </div>
        <div className="scr-title">
          <span className="art" />
          <div style={{ minWidth: 0 }}>
            <div className="t">{init.title}</div>
            <div className="a">{BRAND} · {init.genre}</div>
          </div>
        </div>
        <div className="scr-wave"><canvas /></div>
        <div className="scr-bot">
          <div className="bpm"><span className="bpmv">{init.bpm}</span><small>BPM <span className="tp">+0.0%</span></small></div>
          <div className="ov"><canvas /></div>
          <div className="time"><span>REMAIN</span><b className="tm">-06:24</b></div>
        </div>
        <div className="browse" aria-label={`Track list deck ${num}`}>
          <div className="bhead"><span>COLLECTION · {BRAND} CRATE</span><span>BPM · KEY</span></div>
          <div className="blist" />
        </div>
      </div>
      <div className="pads">
        {PADS.map(p => (
          <button type="button" key={p.fx} className="pad" data-fx={p.fx} style={{ '--pc': p.color } as React.CSSProperties}>
            <b>{p.key}</b>{p.label}
          </button>
        ))}
      </div>
      <div className="cdj-body">
        <div className="cdj-left">
          <div className="smalls">
            <button type="button" className="hwbtn" data-loop>Loop</button>
            <button type="button" className="hwbtn" data-sync aria-pressed="false">Sync</button>
            <button type="button" className="hwbtn" data-master>Master</button>
          </div>
          <div className="bigwrap">
            <button type="button" className="bigbtn cue" data-cue aria-label={`Cue deck ${num}`}>CUE</button>
            <button type="button" className="bigbtn play" data-play aria-label={`Play or pause deck ${num}`}>
              <svg viewBox="0 0 24 24" className="ic-play" aria-hidden="true">
                <path d="M3 4l11 8-11 8z" /><rect x="15" y="5" width="2.6" height="14" /><rect x="19.4" y="5" width="2.6" height="14" />
              </svg>
            </button>
          </div>
        </div>
        <div className="jog-zone">
          <div className="jog" aria-label={`Jog wheel deck ${num}`}>
            <span className="ring-led" /><span className="platter" /><span className="rot" />
            <span className="center"><span className="disc" /><span className="ind" /><span className="hole" /></span>
          </div>
        </div>
        <div className="cdj-right">
          <span className="silk">TEMPO<br />±8</span>
          <div className="tempo" tabIndex={0} role="slider" aria-label={`Tempo deck ${num}`} aria-valuemin={-8} aria-valuemax={8} aria-valuenow={0} data-deck={n}>
            <span className="ticks" /><span className="slot" /><span className="cap" />
          </div>
          <span className="tempo-read">0.0%</span>
          <button type="button" className="hwbtn" data-reset>Reset</button>
        </div>
      </div>
    </div>
  )
}

function Meter({ n }: { n: number }) {
  return (
    <div className="meter" data-m={n}>
      {Array.from({ length: 15 }, (_, i) => <i key={i} className={i >= 13 ? 'r' : i >= 10 ? 'y' : ''} />)}
    </div>
  )
}

function Channel({ ch }: { ch: 0 | 1 }) {
  const num = ch + 1
  return (
    <div className="ch" data-ch={ch}>
      <span className="chno">CH {num}</span>
      <Knob k="trim" ch={ch} label="Trim" aria={`CH${num} Trim`} />
      <Knob k="hi" ch={ch} label="Hi" aria={`CH${num} Hi`} />
      <Knob k="mid" ch={ch} label="Mid" aria={`CH${num} Mid`} />
      <Knob k="low" ch={ch} label="Low" aria={`CH${num} Low`} />
      <Knob k="color" ch={ch} label="Color" color aria={`CH${num} Color`} />
      <button type="button" className="hwbtn cuebtn" tabIndex={-1}>CUE</button>
      <div className="fader" tabIndex={0} role="slider" aria-label={`Channel ${num} fader`} aria-valuemin={0} aria-valuemax={1} aria-valuenow={0.85} data-ch={ch}>
        <span className="ticks" /><span className="slot" /><span className="cap" />
      </div>
    </div>
  )
}

function Mixer() {
  return (
    <div className="unit mixer">
      <Screws />
      <div className="mx-head"><span className="brandline"><b>{BRAND}</b> · MIXER</span><span className="silk">2 CH · BEAT FX</span></div>
      <div className="mx-fx">
        <div className="lcd"><b data-fx-name>BEAT FX · ECHO</b><span data-fx-beat>3/4</span></div>
        <div className="knob-w" style={{ gridRow: '1/3', gridColumn: 4 }}>
          <div className="knob" tabIndex={0} role="slider" aria-label="FX Level" aria-valuemin={-1} aria-valuemax={1} aria-valuenow={-0.2} data-k="fx" data-v={-0.2} data-def={-0.2}>
            <span className="ticks" /><span className="body" />
          </div>
          <span className="silk">Level</span>
        </div>
        <button type="button" className="hwbtn lit" data-fxsel="echo">Echo</button>
        <button type="button" className="hwbtn" data-fxsel="reverb">Reverb</button>
        <button type="button" className="hwbtn" data-fx-on>FX On</button>
      </div>
      <div className="mx-cols">
        <Channel ch={0} />
        <div className="mx-mid">
          <span className="silk">LEVEL</span>
          <div className="meters"><Meter n={0} /><Meter n={1} /></div>
          <Knob k="master" v={0.4} label="Master" aria="Master" />
          <Knob k="booth" label="Booth" aria="Booth" />
        </div>
        <Channel ch={1} />
      </div>
      <div className="xf-row">
        <div className="xfader" tabIndex={0} role="slider" aria-label="Crossfader" aria-valuemin={-1} aria-valuemax={1} aria-valuenow={0}>
          <span className="ticks" /><span className="slot" /><span className="cap" />
        </div>
        <span className="silk">CROSSFADER</span>
      </div>
    </div>
  )
}

export default function Booth() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!rootRef.current) return
    return mountBooth(rootRef.current)
  }, [])

  return (
    <div ref={rootRef} className={`djb ${boothMono.variable}`}>
      <div className="loaded" aria-label="Tracks loaded on the decks">
        {DECK_INIT.map((d, n) => (
          <button type="button" key={n} className="ld" data-open={n}>
            <span className="dn">DECK {n + 1}</span>
            <b data-ld-title>{d.title}</b>
            <small data-ld-info>{d.genre.replace(/\b\w+/g, w => w[0] + w.slice(1).toLowerCase())} · {d.bpm} BPM</small>
            <span className="br">BROWSE</span>
          </button>
        ))}
      </div>
      <div className="booth-tabs" role="tablist" aria-label="Booth sections">
        <button type="button" className="on" data-tab={0}>DECK 1</button>
        <button type="button" data-tab={1}>MIXER</button>
        <button type="button" data-tab={2}>DECK 2</button>
      </div>
      <div className="booth-scale" data-booth-scale>
        <div className="booth" data-booth-rig>
          <div className="slot-panel on" data-panel={0}><Deck n={0} /></div>
          <div className="slot-panel" data-panel={1}><Mixer /></div>
          <div className="slot-panel" data-panel={2}><Deck n={1} /></div>
        </div>
      </div>
      <p className="booth-hint">BROWSE to load · ▶ play · SYNC to match BPM · drag the jog · slide the crossfader</p>
      <p className="booth-note">Eight Afro, Latin, Arabic and Tech House sketches in the crate, generated live in your browser.</p>
    </div>
  )
}
