import Link from 'next/link'
import DemoForm from './DemoForm'


const COURSES = [
  {
    id: 'beginner',
    tag: '01 · Beginner',
    h2: 'Beginner DJ Programme',
    lede: 'Start from zero without feeling lost. Learn the language of DJing and build the confidence to perform a complete set.',
    items: [
      'DJ equipment & signal-flow basics',
      'BPM, beat grids, beatmatching & phrasing',
      'EQ, gain, filters and clean transitions',
      'Rekordbox / library preparation',
      'Set preparation and track selection',
      'First recorded DJ mix',
    ],
    outcome: 'FIRST CONFIDENT MIX',
    outcomeSub: 'Finish with a structured understanding of the decks and a recorded mix you can review and improve.',
    duration: '3-Month Programme',
    ctaLabel: 'Ask About Beginner Course',
    gold: false,
    alt: false,
    reverse: false,
  },
  {
    id: 'professional',
    tag: '02 · Professional',
    h2: 'Professional DJ Programme',
    lede: 'For students who want to take DJing seriously and prepare for real wedding, club, festival and commercial environments.',
    items: [
      'Advanced transitions & harmonic mixing',
      'Crowd reading and energy management',
      'Wedding / Sangeet / Baraat programming',
      'Club & festival set structure',
      'Live performance preparation',
      'Gig-ready music organization and workflow',
    ],
    outcome: 'BOOKING-READY SKILLS',
    outcomeSub: 'Build the practical ability, set discipline and confidence needed before stepping into professional work.',
    duration: '6-Month Programme',
    ctaLabel: 'Ask About Professional Course',
    gold: true,
    alt: true,
    reverse: true,
  },
  {
    id: 'production',
    tag: '03 · Advanced',
    h2: 'DJ + Music Production',
    lede: 'Develop your own sound while becoming a stronger DJ. Ideal for students who want edits, mashups and production skills.',
    items: [
      'DJ performance workflow',
      'Edits, mashups and transition tools',
      'Music-production fundamentals',
      'Arrangement, drums, bass and FX basics',
      'DJ-friendly track preparation',
      'Portfolio project',
    ],
    outcome: 'YOUR OWN SOUND',
    outcomeSub: 'Combine performance knowledge with production fundamentals and create material that supports your DJ identity.',
    duration: '6-Month Programme',
    ctaLabel: 'Ask About DJ + Production',
    gold: false,
    alt: false,
    reverse: false,
  },
]

export default function CoursesContent() {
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
            <span>Courses</span>
          </p>

          {/* Readout badge */}
          <span className="readout">DJ Courses · Ahmedabad</span>

          {/* H1 */}
          <h1 className="font-display text-[clamp(2.2rem,4.5vw,3.8rem)] font-black uppercase leading-[1.05] tracking-tight text-ink my-5">
            Choose your DJ path.
          </h1>

          {/* Subtitle */}
          <p className="font-body text-[1.1rem] text-ink-dim max-w-[640px] leading-relaxed">
            Every programme is designed around practical deck time, structured learning and the situations DJs actually face at events.
          </p>
        </div>
      </section>

      {/* Course details */}
      {COURSES.map(({ id, tag, h2, lede, items, outcome, outcomeSub, duration, ctaLabel, gold, alt, reverse }) => (
        <section key={id} id={id} className={`py-20 border-b border-line ${alt ? 'bg-plum' : ''}`}>
          <div className="max-w-[1180px] mx-auto px-6">
            <div className={`grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-16 items-center ${reverse ? 'lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1' : ''}`}>
              <div>
                <span className="font-mono text-[0.72rem] text-cyan uppercase tracking-widest">{tag}</span>
                <h2 className="font-display uppercase text-[clamp(1.6rem,3vw,2.4rem)] mt-3 mb-4 text-ink">{h2}</h2>
                <p className="text-ink-dim text-lg mb-5 max-w-[540px]">{lede}</p>
                <ul className="space-y-2 mb-7">
                  {items.map(item => (
                    <li key={item} className="relative pl-5 text-[0.85rem] text-ink-dim before:content-['✓'] before:absolute before:left-0 before:text-cyan">{item}</li>
                  ))}
                </ul>
                <Link href="#demo"
                  className={`font-display inline-flex items-center justify-center text-[0.85rem] uppercase tracking-widest px-7 py-4 rounded-full font-bold transition active:scale-[0.97] ${gold ? 'bg-gold text-on-gold hover:shadow-[0_0_0_4px_rgba(255,182,39,0.25)]'
                      : 'border border-line text-ink hover:border-gold hover:text-gold'}`}>
                  {ctaLabel}
                </Link>
              </div>
              <div className={`rounded-[20px] p-8 bg-plum border ${gold ? 'border-gold' : 'border-line'}`}>
                <span className="readout">Outcome</span>
                <strong className="font-display text-[clamp(1.6rem,3vw,2.4rem)] text-gold block mt-5 mb-3 leading-tight">{outcome}</strong>
                <p className="text-ink-dim text-sm">{outcomeSub}</p>
                <small className="font-mono block mt-6 text-[0.7rem] text-cyan">{duration}</small>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Gujarat specialisations */}
      <section className="bg-plum py-20 border-b border-line">
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="max-w-[640px] mb-10">
            <span className="readout">Gujarat Specialisations</span>
            <h2 className="font-display uppercase text-[clamp(1.7rem,3.4vw,2.6rem)] mt-4 text-ink">Train for the gigs around you.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { tag: 'Wedding', h: 'Sangeet & Baraat', p: 'Entries, energy control, commercial programming and fast decision-making.' },
              { tag: 'Festival', h: 'Garba & Navratri', p: 'Gujarati programming, BPM flow and long-form energy planning.' },
              { tag: 'Nightlife', h: 'Club & Festival', p: 'Longer sets, harmonic mixing, crowd reading and performance structure.' },
            ].map(({ tag, h, p }) => (
              <div key={h} className="bg-plum2 rounded-[14px] p-7 border border-line transition-all hover:-translate-y-1 hover:border-gold">
                <span className="font-mono text-[0.72rem] text-cyan uppercase tracking-widest">{tag}</span>
                <h3 className="font-display text-[1.15rem] mt-3 mb-2 text-ink">{h}</h3>
                <p className="text-[0.92rem] text-ink-dim">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo form */}
      <section id="demo" className="py-20">
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="max-w-[640px] mb-10">
            <span className="readout">Free Practical Session</span>
            <h2 className="font-display uppercase text-[clamp(1.7rem,3.4vw,2.6rem)] mt-4 mb-3 text-ink">Get on the decks before you enrol.</h2>
            <p className="text-ink-dim text-lg">Tell us your level and goal. The academy can confirm the demo over WhatsApp or phone.</p>
          </div>
          <DemoForm />
        </div>
      </section>
    </>
  )
}
