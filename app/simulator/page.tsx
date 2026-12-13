import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_URL, OPEN_GRAPH_BASE } from '@/lib/config'
import Booth from './booth/Booth'

export const metadata: Metadata = {
  title: 'Free Online DJ Simulator — Practice Mixing in Your Browser',
  description:
    'Free browser-based DJ simulator: two decks and a 2-channel mixer with jog wheels, tempo, SYNC, hot cues, EQ, filter, echo/reverb and a crossfader. No equipment needed.',
  alternates: { canonical: `${SITE_URL}/simulator` },
  openGraph: {
    ...OPEN_GRAPH_BASE,
    url: `${SITE_URL}/simulator`,
    title: 'Free Online DJ Simulator | Affection The DJ Academy',
    description: 'Two decks, a full mixer and a crate of live-generated tracks — right in your browser.',
  },
}

export default function SimulatorPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-line pt-16 pb-14 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[20%] -right-[5%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(255,61,130,0.18),transparent_65%)]"
        />
        <div className="site-container relative">
          <p className="font-mono text-[0.75rem] text-ink-dim mb-6 tracking-wider">
            <Link href="/" className="text-ink-dim no-underline transition-colors duration-150 hover:text-gold">Home</Link>
            <span className="mx-1.5">/</span>
            <span>DJ Simulator</span>
          </p>
          <span className="readout">Free · Browser-Based</span>
          <h1 className="font-display text-[clamp(2.2rem,4.5vw,3.8rem)] font-black uppercase leading-[1.05] tracking-tight text-ink my-5">
            Step behind the decks.
          </h1>
          <p className="font-body text-[1.1rem] text-ink-dim max-w-[640px] leading-relaxed">
            Two decks, two tracks. Browse the crate, hit play, press SYNC to lock the tempos and ride the crossfader — no equipment needed.
          </p>
        </div>
      </section>

      {/* Booth */}
      <section className="py-16" aria-label="DJ booth">
        <div className="site-container">
          <Booth />
        </div>
      </section>

      {/* Tips */}
      <section className="py-16 border-t border-line bg-plum">
        <div className="site-container grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-[14px] p-7 border border-line bg-plum2">
            <span className="font-mono text-[0.72rem] text-cyan uppercase tracking-widest">Tip</span>
            <h3 className="font-display text-[1.15rem] mt-3 mb-2 text-ink">Match tempo before you blend</h3>
            <p className="text-[0.92rem] text-ink-dim">
              Load two tracks, then match their BPM with the tempo fader — or press SYNC — before you move the crossfader. Cut the low EQ on the incoming track so the basslines don&apos;t clash.
            </p>
          </div>
          <div className="rounded-[14px] p-7 border border-line bg-plum2">
            <span className="font-mono text-[0.72rem] text-cyan uppercase tracking-widest">Next step</span>
            <h3 className="font-display text-[1.15rem] mt-3 mb-2 text-ink">Check your key compatibility</h3>
            <p className="text-[0.92rem] text-ink-dim">Every track in the crate shows its Camelot key. Plan your next blend with the BPM &amp; Key Calculator.</p>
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
