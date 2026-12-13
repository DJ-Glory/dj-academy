'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { QUIZ, QUIZ_CATEGORIES, type QuizQuestion } from '@/lib/quiz-data'

type Phase = 'intro' | 'quiz' | 'result'

const ADVANCE_DELAY_MS = 900

function shuffled<T>(items: readonly T[]): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/** Shuffle each question's options so the correct answer isn't always in the same slot. */
function shuffleQuiz(quiz: readonly QuizQuestion[]): QuizQuestion[] {
  return quiz.map(q => {
    const order = shuffled(q.options.map((_, i) => i))
    return { ...q, options: order.map(i => q.options[i]), correct: order.indexOf(q.correct) }
  })
}

export default function SkillTestClient() {
  const [phase, setPhase] = useState<Phase>('intro')
  const [questions, setQuestions] = useState<QuizQuestion[]>(QUIZ)
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [catScores, setCatScores] = useState<Record<string, number>>({})
  const [chosen, setChosen] = useState<number | null>(null)
  // A ref (not state) so two fast clicks can't both register an answer.
  const lockedRef = useRef(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current)
  }, [])

  function startQuiz() {
    if (timerRef.current) clearTimeout(timerRef.current)
    setQuestions(shuffleQuiz(QUIZ))
    setPhase('quiz')
    setIndex(0)
    setScore(0)
    setCatScores({})
    setChosen(null)
    lockedRef.current = false
  }

  function answerQuiz(i: number) {
    if (lockedRef.current) return
    lockedRef.current = true
    setChosen(i)
    const q = questions[index]
    if (i === q.correct) {
      setScore(s => s + 1)
      setCatScores(c => ({ ...c, [q.cat]: (c[q.cat] ?? 0) + 1 }))
    }
    timerRef.current = setTimeout(() => {
      if (index + 1 < questions.length) {
        setIndex(index + 1)
        setChosen(null)
        lockedRef.current = false
      } else {
        setPhase('result')
      }
    }, ADVANCE_DELAY_MS)
  }

  // Result computations
  const pct = Math.round((score / questions.length) * 100)
  const level = pct >= 80 ? 'Advanced' : pct >= 50 ? 'Intermediate' : 'Beginner'
  const sorted = Object.entries(catScores).sort((a, b) => b[1] - a[1])
  const strong = sorted.length ? sorted[0][0] : '—'
  const weakCats = QUIZ_CATEGORIES.filter(c => !catScores[c])
  const improve = weakCats.length ? weakCats.slice(0, 2).join(', ') : 'Fine-tuning advanced transitions'

  const q = questions[index]
  const answered = index + (chosen !== null ? 1 : 0)
  const progress = (answered / questions.length) * 100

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
            <span>DJ Skill Test</span>
          </p>

          {/* Readout badge */}
          <span className="readout">{QUIZ_CATEGORIES.length} Categories · {QUIZ.length} Questions</span>

          {/* H1 */}
          <h1 className="font-display text-[clamp(2.2rem,4.5vw,3.8rem)] font-black uppercase leading-[1.05] tracking-tight text-ink my-5">
            DJ Skill Test
          </h1>

          {/* Subtitle */}
          <p className="font-body text-[1.1rem] text-ink-dim max-w-[640px] leading-relaxed">
            Beatmatching, BPM, phrasing, EQ, harmonic mixing, track selection and crowd reading — real scenarios, instant level.
          </p>
        </div>
      </section>

      {/* Quiz panel */}
      <section className="py-16">
        <div className="site-container">
          <div className="max-w-[680px] mx-auto rounded-[14px] p-8 border border-line bg-plum">
            {/* ── Intro ── */}
            {phase === 'intro' && (
              <>
                <h3 className="font-display text-[1.25rem] text-ink mb-3">Ready?</h3>
                <p className="text-ink-dim mb-6">
                  {QUIZ.length} questions, about 2 minutes. No signup needed — you&apos;ll get your DJ level and a personalised focus area at the end.
                </p>
                <button type="button" onClick={startQuiz}
                  className="font-display inline-flex items-center justify-center bg-gold text-on-gold text-[0.85rem] uppercase tracking-widest px-7 py-4 rounded-full font-bold transition hover:shadow-[0_0_0_4px_rgba(255,182,39,0.25)]">
                  Start Skill Test
                </button>
              </>
            )}

            {/* ── Quiz ── */}
            {phase === 'quiz' && (
              <>
                {/* Progress bar */}
                <div
                  className="h-2 rounded-full border border-line overflow-hidden mb-5 bg-void"
                  role="progressbar"
                  aria-label="Questions answered"
                  aria-valuemin={0}
                  aria-valuemax={questions.length}
                  aria-valuenow={answered}
                >
                  <div className="bar-fill" style={{ width: `${progress}%` }} />
                </div>
                <p className="font-mono text-[0.8rem] text-ink-dim mb-2">
                  Question {index + 1} of {questions.length}
                </p>
                <span className="readout mb-4">{q.cat}</span>
                <h3 className="font-display text-[1.1rem] text-ink mt-4 mb-5 leading-snug">{q.q}</h3>
                <div className="space-y-3">
                  {q.options.map((opt, i) => {
                    let cls = 'block w-full text-left rounded-[10px] px-4 py-4 border font-body text-ink text-[0.95rem] transition-colors'
                    if (chosen === null) {
                      cls += ' border-line bg-void cursor-pointer hover:border-gold'
                    } else if (i === q.correct) {
                      cls += ' border-cyan bg-cyan/10'
                    } else if (i === chosen) {
                      cls += ' border-magenta bg-magenta/10'
                    } else {
                      cls += ' border-line bg-void'
                    }
                    return (
                      <button
                        type="button"
                        key={`${index}-${i}`}
                        onClick={() => answerQuiz(i)}
                        disabled={chosen !== null}
                        className={cls}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>
              </>
            )}

            {/* ── Result ── */}
            {phase === 'result' && (
              <div className="text-center">
                {/* Score ring */}
                <div className="font-mono w-[150px] h-[150px] rounded-full flex flex-col items-center justify-center mx-auto mb-5 border-8 border-line">
                  <span className="text-[2.2rem] leading-none text-gold">{pct}</span>
                  <span className="text-[0.7rem] text-ink-dim">/ 100</span>
                </div>
                <h3 className="font-display text-[1.25rem] text-ink mb-4">DJ Level: {level}</h3>
                <div className="text-left max-w-[420px] mx-auto mb-6 space-y-2">
                  <p><strong className="text-cyan">Strong:</strong> <span className="text-ink-dim">{strong}</span></p>
                  <p><strong className="text-magenta">Improve:</strong> <span className="text-ink-dim">{improve}</span></p>
                </div>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link href="/courses#demo"
                    className="font-display inline-flex items-center justify-center bg-gold text-on-gold text-[0.85rem] uppercase tracking-widest px-7 py-4 rounded-full font-bold transition hover:shadow-[0_0_0_4px_rgba(255,182,39,0.25)]">
                    Get Your Learning Roadmap
                  </Link>
                  <button type="button" onClick={startQuiz}
                    className="font-display inline-flex items-center justify-center border border-line text-ink text-[0.85rem] uppercase tracking-widest px-7 py-4 rounded-full transition hover:border-gold hover:text-gold">
                    Retake Test
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
