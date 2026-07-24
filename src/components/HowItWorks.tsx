import { type ReactNode } from 'react'
import { useVisible, useFadeInOut } from '../lib/hooks'

const STEPS: {
  number: string
  title: string
  body: string
  color: string
  visual: ReactNode
}[] = [
  {
    number: '01',
    title: 'Register with intent',
    body: 'Participants sign up with their skills, interests, and track preference. Organizers get a live, structured view of who’s coming — not a static form response sheet.',
    color: '#818cf8',
    visual: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {[
          { name: 'Aarav S.', skills: 'React, Node, Figma', track: 'AI/ML', status: 'Registered' },
          { name: 'Diya P.', skills: 'Python, Data, UI', track: 'AI/ML', status: 'Registered' },
          { name: 'Kabir M.', skills: 'Solidity, Rust', track: 'Web3', status: 'Registered' },
          { name: 'Sara K.', skills: 'Java, Spring', track: 'Backend', status: 'Pending' },
        ].map((p) => (
          <div
            key={p.name}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              background: 'var(--bg-card-hover)',
              border: '1px solid var(--border)',
              borderRadius: 10,
              padding: '11px 14px',
            }}
          >
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                background: 'linear-gradient(135deg,#818cf8,#a78bfa)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 11,
                fontWeight: 700,
                color: '#fff',
                flexShrink: 0,
              }}
            >
              {p.name[0]}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12.5, color: 'var(--text-muted)', fontWeight: 600 }}>
                {p.name}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-faint)' }}>{p.skills}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 2 }}>
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 9,
                  color: '#818cf8',
                  background: 'rgba(129,140,248,0.1)',
                  borderRadius: 100,
                  padding: '1px 8px',
                }}
              >
                {p.track}
              </span>
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 9,
                  color: p.status === 'Registered' ? '#22c55e' : '#fbbf24',
                }}
              >
                {p.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    number: '02',
    title: 'Team up smartly',
    body: 'Instead of a free-for-all Discord channel, HackMate helps people find teammates based on complementary skills and shared track interest. Teams form, lock in, and get a dedicated space — well before the event starts.',
    color: '#e879f9',
    visual: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div
          style={{
            background: 'rgba(232,121,249,0.06)',
            border: '1px solid rgba(232,121,249,0.2)',
            borderRadius: 10,
            padding: '14px 16px',
            fontFamily: "'Space Mono', monospace",
            fontSize: 12,
            color: '#c4b5fd',
            lineHeight: 1.7,
          }}
        >
          <span style={{ color: 'var(--text-faint)' }}>// Team matching</span>
          <br />
          <span style={{ color: '#e879f9' }}>"Match me with frontend + backend</span>
          <br />
          <span style={{ color: '#e879f9' }}> teammates in the AI/ML track"</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 0' }}>
          <div style={{ flex: 1, height: 1, background: 'var(--divider)' }} />
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 10,
              color: 'var(--text-ghost)',
            }}
          >
            HACKMATE SUGGESTS
          </span>
          <div style={{ flex: 1, height: 1, background: 'var(--divider)' }} />
        </div>
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 10,
            padding: '14px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          {[
            { team: 'Team Quantum', members: '3 / 4', match: '94%', color: '#22c55e' },
            { team: 'Neural Ninjas', members: '2 / 4', match: '88%', color: '#22c55e' },
            { team: 'Byte Busters', members: '3 / 4', match: '81%', color: '#fbbf24' },
          ].map((t, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 6,
                  background: 'linear-gradient(135deg,#818cf8,#e879f9)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 9,
                  fontWeight: 900,
                  color: '#fff',
                  flexShrink: 0,
                }}
              >
                {i + 1}
              </div>
              <span style={{ fontSize: 12, color: 'var(--text-muted)', flex: 1 }}>{t.team}</span>
              <span style={{ fontSize: 11, color: 'var(--text-faint)' }}>{t.members}</span>
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 11,
                  color: t.color,
                  fontWeight: 700,
                }}
              >
                {t.match}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    number: '03',
    title: 'Submit without panic',
    body: 'A submission flow built to survive last-minute chaos: clear requirements per track, autosave, and a deadline system that doesn’t quietly fail when a hundred people hit submit in the same minute.',
    color: '#22d3ee',
    visual: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 4,
          }}
        >
          <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)' }}>
            Submission dashboard
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: '#22c55e',
                boxShadow: '0 0 8px #22c55e',
                animation: 'livePulse 1.5s ease-in-out infinite',
              }}
            />
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 10,
                color: '#22c55e',
              }}
            >
              AUTOSAVED
            </span>
          </div>
        </div>
        {[
          { team: 'Team Quantum', status: 'Submitted', time: '14:03:22', ok: true },
          { team: 'Neural Ninjas', status: 'Drafting', time: '—', ok: false },
          { team: 'Byte Busters', status: 'Submitted', time: '14:02:58', ok: true },
          { team: 'Code Storm', status: 'Submitted', time: '14:03:01', ok: true },
          { team: 'All teams', status: '3 of 78 submitted', time: 'deadline 6:00pm', ok: true },
        ].map((log, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              gap: 12,
              alignItems: 'flex-start',
              padding: '8px 12px',
              borderRadius: 8,
              background: i === 4 ? 'rgba(34,211,238,0.06)' : 'var(--bg-card-hover)',
              border: `1px solid ${i === 4 ? 'rgba(34,211,238,0.2)' : 'var(--border)'}`,
            }}
          >
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 10,
                color: 'var(--text-ghost)',
                flexShrink: 0,
                paddingTop: 1,
              }}
            >
              {log.time}
            </span>
            <span style={{ fontSize: 12, color: 'var(--text-dim)', flex: 1 }}>{log.team}</span>
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 10,
                color: i === 4 ? '#22d3ee' : log.ok ? '#22c55e' : '#fbbf24',
                fontWeight: 600,
              }}
            >
              {log.status}
            </span>
          </div>
        ))}
      </div>
    ),
  },
]

function StepCard({
  step,
  index,
}: {
  step: (typeof STEPS)[number]
  index: number
}) {
  const { ref, visible } = useVisible(0.15)
  const isReversed = index % 2 !== 0

  return (
    <div
      ref={ref}
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 'clamp(32px, 6vw, 80px)',
        alignItems: 'center',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(40px)',
        transition: `opacity 0.8s ${index * 0.1}s cubic-bezier(.16,1,.3,1), transform 0.8s ${index * 0.1}s cubic-bezier(.16,1,.3,1)`,
        direction: isReversed ? 'rtl' : 'ltr',
      }}
    >
      {/* text side */}
      <div style={{ direction: 'ltr' }}>
        <div
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 11,
            fontWeight: 700,
            color: step.color,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            marginBottom: 20,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 32,
              height: 32,
              borderRadius: 9,
              background: `${step.color}15`,
              border: `1px solid ${step.color}30`,
              fontSize: 13,
              fontWeight: 900,
              color: step.color,
            }}
          >
            {step.number}
          </span>
          Step {step.number}
        </div>

        <h3
          style={{
            fontSize: 'clamp(26px, 3.5vw, 42px)',
            fontWeight: 900,
            color: 'var(--text)',
            letterSpacing: '-0.04em',
            lineHeight: 1.08,
            marginBottom: 18,
          }}
        >
          {step.title}
        </h3>

        <p
          style={{
            fontSize: 16,
            color: 'var(--text-dim)',
            lineHeight: 1.75,
            maxWidth: 420,
            letterSpacing: '-0.01em',
          }}
        >
          {step.body}
        </p>

        <div
          style={{
            marginTop: 32,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 13.5,
            fontWeight: 600,
            color: step.color,
            cursor: 'pointer',
            letterSpacing: '-0.01em',
          }}
        >
          Learn more
          <span style={{ fontSize: 16, transition: 'transform 0.2s' }}>→</span>
        </div>
      </div>

      {/* visual side */}
      <div
        style={{
          direction: 'ltr',
          background: 'var(--bg-card)',
          border: `1px solid ${step.color}18`,
          borderRadius: 20,
          padding: 'clamp(20px, 3vw, 32px)',
          boxShadow: `0 0 60px ${step.color}10, var(--shadow-hover)`,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -60,
            right: -60,
            width: 160,
            height: 160,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${step.color}20 0%, transparent 70%)`,
            pointerEvents: 'none',
          }}
        />
        {step.visual}
      </div>
    </div>
  )
}

export function HowItWorks() {
  const { ref, visible } = useFadeInOut(0.2, 0.05)

  return (
    <section
      id="how-it-works"
      style={{
        background: 'var(--bg)',
        padding: 'clamp(80px, 10vw, 140px) clamp(24px, 6vw, 80px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 900,
          height: 600,
          background: 'radial-gradient(ellipse, rgba(129,140,248,0.05) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
        <div
          ref={ref}
          style={{
            textAlign: 'center',
            marginBottom: 'clamp(60px, 8vw, 100px)',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.7s cubic-bezier(.16,1,.3,1), transform 0.7s cubic-bezier(.16,1,.3,1)',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: 'rgba(129,140,248,0.08)',
              border: '1px solid rgba(129,140,248,0.2)',
              borderRadius: 100,
              padding: '6px 16px',
              marginBottom: 28,
            }}
          >
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 10,
                letterSpacing: '0.16em',
                color: '#818cf8',
                textTransform: 'uppercase',
                fontWeight: 700,
              }}
            >
              How it works
            </span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(36px, 6vw, 72px)',
              fontWeight: 900,
              color: 'var(--text)',
              letterSpacing: '-0.045em',
              lineHeight: 1.0,
              marginBottom: 20,
            }}
          >
            From sign-up to
            <br />
            <span
              style={{
                background: 'linear-gradient(100deg, #818cf8 0%, #e879f9 50%, #22d3ee 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              winners announced.
            </span>
          </h2>

          <p
            style={{
              fontSize: 17,
              color: 'var(--text-faint)',
              maxWidth: 500,
              margin: '0 auto',
              lineHeight: 1.7,
              letterSpacing: '-0.01em',
            }}
          >
            HackMate is structured around the real lifecycle of a hackathon — not generic event
            features bolted on after the fact.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(60px, 10vw, 120px)' }}>
          {STEPS.map((step, i) => (
            <StepCard key={i} step={step} index={i} />
          ))}
        </div>

        <div
          style={{
            marginTop: 'clamp(60px, 8vw, 100px)',
            display: 'flex',
            gap: 32,
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          {[
            { value: '120+', label: 'Events run' },
            { value: '15K+', label: 'Participants' },
            { value: '99.9%', label: 'Submission uptime' },
            { value: '0', label: 'Spreadsheets needed' },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                textAlign: 'center',
                padding: '20px 28px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 14,
                minWidth: 130,
              }}
            >
              <div
                style={{
                  fontSize: 'clamp(24px,3vw,36px)',
                  fontWeight: 900,
                  color: 'var(--text)',
                  letterSpacing: '-0.04em',
                  lineHeight: 1,
                  marginBottom: 6,
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 10,
                  color: 'var(--text-faint)',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          section#how-it-works > div > div:nth-child(2) > div {
            grid-template-columns: 1fr !important;
            direction: ltr !important;
          }
        }
      `}</style>
    </section>
  )
}
