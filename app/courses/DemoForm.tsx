'use client'

import { whatsappLink } from '@/lib/config'

const fieldCls = 'w-full rounded-lg px-4 py-3 text-[0.95rem] mb-5 border border-line bg-[#120e1a] font-body text-ink outline-none focus:border-gold transition-colors'
const labelCls = 'block font-mono text-[0.72rem] uppercase tracking-widest text-ink-dim mb-2'

function submitDemo(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault()
  const data = new FormData(e.currentTarget)
  const field = (name: string) => String(data.get(name) ?? '').trim()
  const note = field('message')

  const messageText = [
    'Hi! I want to book a free DJ demo at Affection The DJ Academy.',
    '',
    `Name: ${field('name')}`,
    `Phone: ${field('phone')}`,
    `Level: ${field('level')}`,
    `Goal: ${field('goal')}`,
    ...(note ? [`Note: ${note}`] : []),
  ].join('\n')

  window.open(whatsappLink(messageText), '_blank', 'noopener,noreferrer')
}

export default function DemoForm() {
  return (
    <form onSubmit={submitDemo} className="max-w-[760px] rounded-[14px] p-8 border border-line bg-plum">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
        <div>
          <label htmlFor="dName" className={labelCls}>Name</label>
          <input id="dName" name="name" required type="text" autoComplete="name" placeholder="Your name" className={fieldCls} />
        </div>
        <div>
          <label htmlFor="dPhone" className={labelCls}>WhatsApp number</label>
          <input id="dPhone" name="phone" required type="tel" autoComplete="tel" placeholder="+91 …" minLength={10}
            className={fieldCls} />
        </div>
        <div>
          <label htmlFor="dLevel" className={labelCls}>Your level</label>
          <select id="dLevel" name="level" className={fieldCls}>
            <option>Complete beginner</option>
            <option>I&apos;ve already tried DJing</option>
            <option>I perform occasionally</option>
            <option>Not sure</option>
          </select>
        </div>
        <div>
          <label htmlFor="dGoal" className={labelCls}>Main goal</label>
          <select id="dGoal" name="goal" className={fieldCls}>
            <option>Learn DJing as a career</option>
            <option>Wedding / event DJing</option>
            <option>Club / festival DJing</option>
            <option>Hobby / personal skill</option>
            <option>DJ + Music Production</option>
          </select>
        </div>
      </div>
      <label htmlFor="dMsg" className={labelCls}>Anything you want us to know?</label>
      <textarea id="dMsg" name="message" rows={4} placeholder="Age, experience, preferred timing, etc."
        className={`${fieldCls} mb-6 resize-none`} />
      <button type="submit"
        className="font-display inline-flex items-center justify-center bg-gold text-on-gold text-[0.85rem] uppercase tracking-widest px-7 py-4 rounded-full font-bold transition hover:shadow-[0_0_0_4px_rgba(255,182,39,0.25)]">
        Send Demo Enquiry on WhatsApp
      </button>
      <p className="text-[0.72rem] text-ink-dim mt-3">Your message opens in WhatsApp. No payment is required to request the demo.</p>
    </form>
  )
}
