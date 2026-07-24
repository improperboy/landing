import { useState } from 'react'
import { useVisible, useFadeInOut } from '../lib/hooks'

const FAQS = [
  {
    q: 'How is HackMate different from Devpost or Google Forms?',
    a: "Devpost is a submission portal. Google Forms is a form. HackMate is the entire event — registration, team formation, scheduling, submissions, judging, and results — as one connected system where every stage feeds the next. No manual reconciliation across five tools.",
  },
  {
    q: 'Do participants need to create an account?',
    a: 'Yes, but it takes 30 seconds. Participants sign up with their skills, interests, and track preference, which feeds directly into team matching and their team home base. No re-entering information at any stage.',
  },
  {
    q: 'Can HackMate handle large hackathons?',
    a: 'Yes. The platform is built with a bias toward reliability under load — the hardest 30 minutes of any hackathon is the submission deadline, and HackMate is designed specifically for that failure mode. The Institution plan supports unlimited participants.',
  },
  {
    q: 'How does team matching work?',
    a: 'Participants enter their skills and track preference during registration. HackMate suggests teammates based on complementary skills and shared track interest — so a frontend dev and a backend dev in the AI/ML track get matched, not two people who both only know CSS.',
  },
  {
    q: 'Is judging really consistent?',
    a: 'Yes. Every judge scores against the same rubric, on the same scale, with a traceable scoring flow. Results are explainable — you can show a participant exactly how their team was evaluated, not just a final number.',
  },
  {
    q: 'Can we reuse our event data next time?',
    a: 'That’s the point. Each event leaves behind a full record — structure, tracks, rubrics, participant data, feedback — that organizers can build on for the next event instead of starting from a blank spreadsheet every time.',
  },
]

function FAQItem({ faq, i }: { faq: (typeof FAQS)[number]; i: number }) {
  const [open, setOpen] = useState(false)
  const { ref, visible } = useVisible(0.2)

  return (
    <div
      ref={ref}
      style={{
        borderBottom: '1px solid var(--divider)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(16px)',
        transition: `opacity 0.5s ${i * 0.05}s cubic-bezier(.16,1,.3,1), transform 0.5s ${i * 0.05}s cubic-bezier(.16,1,.3,1)`,
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 16,
          padding: '24px 0',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <span
          style={{
            fontSize: 'clamp(15px, 1.8vw, 17px)',
            fontWeight: 600,
            color: 'var(--text)',
            letterSpacing: '-0.02em',
          }}
        >
          {faq.q}
        </span>
        <span
          style={{
            flexShrink: 0,
            width: 28,
            height: 28,
            borderRadius: 8,
            background: 'var(--bg-card-hover)',
            border: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 16,
            color: 'var(--text-muted)',
            transition: 'transform 0.25s',
            transform: open ? 'rotate(45deg)' : 'rotate(0)',
          }}
        >
          +
        </span>
      </button>
      <div
        style={{
          maxHeight: open ? 300 : 0,
          overflow: 'hidden',
          transition: 'max-height 0.3s ease, opacity 0.3s ease',
          opacity: open ? 1 : 0,
        }}
      >
        <p
          style={{
            fontSize: 14.5,
            color: 'var(--text-dim)',
            lineHeight: 1.7,
            paddingBottom: 24,
            maxWidth: 640,
            letterSpacing: '-0.01em',
          }}
        >
          {faq.a}
        </p>
      </div>
    </div>
  )
}

export function FAQ() {
  const { ref, visible } = useFadeInOut(0.2, 0.05)

  return (
    <section
      id="faq"
      style={{
        background: 'var(--bg)',
        padding: 'clamp(80px,10vw,140px) clamp(24px,6vw,80px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: 760, margin: '0 auto', position: 'relative' }}>
        <div
          ref={ref}
          style={{
            textAlign: 'center',
            marginBottom: 'clamp(40px,6vw,64px)',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            transition:
              'opacity 0.7s cubic-bezier(.16,1,.3,1), transform 0.7s cubic-bezier(.16,1,.3,1)',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: 'rgba(52,211,153,0.08)',
              border: '1px solid rgba(52,211,153,0.2)',
              borderRadius: 100,
              padding: '6px 16px',
              marginBottom: 24,
            }}
          >
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 10,
                letterSpacing: '0.16em',
                color: '#34d399',
                textTransform: 'uppercase',
                fontWeight: 700,
              }}
            >
              FAQ
            </span>
          </div>
          <h2
            style={{
              fontSize: 'clamp(34px,5.5vw,64px)',
              fontWeight: 900,
              color: 'var(--text)',
              letterSpacing: '-0.045em',
              lineHeight: 1.0,
              marginBottom: 18,
            }}
          >
            Questions, answered.
          </h2>
          <p
            style={{
              fontSize: 17,
              color: 'var(--text-faint)',
              maxWidth: 440,
              margin: '0 auto',
              lineHeight: 1.7,
              letterSpacing: '-0.01em',
            }}
          >
            Everything you need to know about running your hackathon on HackMate. Can’t find an
            answer? Talk to our team.
          </p>
        </div>

        <div>
          {FAQS.map((faq, i) => (
            <FAQItem key={i} faq={faq} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
