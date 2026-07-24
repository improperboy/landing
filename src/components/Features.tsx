import { useVisible, useFadeInOut } from '../lib/hooks'

const USPS = [
  {
    headline: 'Built around the actual hackathon timeline',
    body: 'The product\u2019s structure mirrors the real sequence of an event \u2014 register, team up, build, submit, judge, results \u2014 instead of a generic dashboard with "features" scattered across it.',
    stat: '6 stages',
    statLabel: 'one connected lifecycle, not five disconnected tools',
    color: '#818cf8',
  },
  {
    headline: 'Organizer visibility as a first-class feature',
    body: 'Organizers can see the live state of the event \u2014 registrations, team formation, submission status, judging progress \u2014 as it happens, instead of finding out what\u2019s broken after the fact.',
    stat: 'Real-time',
    statLabel: 'live event visibility, not post-mortem guessing',
    color: '#e879f9',
  },
  {
    headline: 'Reliable under load, by design',
    body: 'The hardest 30 minutes of any hackathon is the submission deadline. HackMate is built with that specific failure mode in mind, rather than treating it as an edge case to handle later.',
    stat: '99.9%',
    statLabel: 'submission uptime during peak deadline load',
    color: '#22d3ee',
  },
]

function USPCard({ usp, i }: { usp: (typeof USPS)[number]; i: number }) {
  const { ref, visible } = useVisible(0.1)
  return (
    <div
      ref={ref}
      style={{
        background: 'var(--bg)',
        padding: 'clamp(28px,4vw,44px) clamp(24px,3vw,36px)',
        position: 'relative',
        overflow: 'hidden',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 0.7s ${i * 0.12}s cubic-bezier(.16,1,.3,1), transform 0.7s ${i * 0.12}s cubic-bezier(.16,1,.3,1)`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '15%',
          right: '15%',
          height: 1,
          background: `linear-gradient(90deg, transparent, ${usp.color}60, transparent)`,
        }}
      />
      <div
        style={{
          fontSize: 'clamp(32px,4vw,52px)',
          fontWeight: 900,
          letterSpacing: '-0.05em',
          lineHeight: 1,
          marginBottom: 6,
          background: `linear-gradient(135deg, ${usp.color}, var(--text))`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        {usp.stat}
      </div>
      <div
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: 10,
          color: 'var(--text-ghost)',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          marginBottom: 24,
        }}
      >
        {usp.statLabel}
      </div>
      <div style={{ height: 1, background: 'var(--divider)', marginBottom: 24 }} />
      <h3
        style={{
          fontSize: 18,
          fontWeight: 800,
          color: 'var(--text)',
          letterSpacing: '-0.03em',
          lineHeight: 1.2,
          marginBottom: 12,
        }}
      >
        {usp.headline}
      </h3>
      <p style={{ fontSize: 14, color: 'var(--text-dim)', lineHeight: 1.7, margin: 0 }}>
        {usp.body}
      </p>
      <div
        style={{
          position: 'absolute',
          bottom: -60,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 200,
          height: 120,
          background: `radial-gradient(ellipse, ${usp.color}10 0%, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />
    </div>
  )
}

export function Features() {
  const { ref, visible } = useFadeInOut(0.15, 0.05)

  return (
    <section
      id="features"
      style={{
        background: 'var(--bg)',
        padding: 'clamp(80px,10vw,140px) clamp(24px,6vw,80px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 90% 80% at 50% 50%, black 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 90% 80% at 50% 50%, black 30%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
        <div
          ref={ref}
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            transition:
              'opacity 0.7s cubic-bezier(.16,1,.3,1), transform 0.7s cubic-bezier(.16,1,.3,1)',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                background: 'rgba(129,140,248,0.08)',
                border: '1px solid rgba(129,140,248,0.2)',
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
                  color: '#818cf8',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                }}
              >
                Why HackMate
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
              Not another tool for the pile.
              <br />
              <span
                style={{
                  background: 'linear-gradient(100deg,#818cf8 0%,#e879f9 55%,#22d3ee 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                The replacement for the pile.
              </span>
            </h2>
            <p
              style={{
                fontSize: 17,
                color: 'var(--text-faint)',
                maxWidth: 480,
                margin: '0 auto',
                lineHeight: 1.7,
                letterSpacing: '-0.01em',
              }}
            >
              Generic event software repurposed for hackathons, or a single-purpose tool that only
              solves one slice. HackMate is neither \u2014 it\u2019s designed end-to-end, specifically
              for the shape of a hackathon.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 2,
              background: 'var(--border-strong)',
              border: '1px solid var(--border)',
              borderRadius: 22,
              overflow: 'hidden',
            }}
          >
            {USPS.map((usp, i) => (
              <USPCard key={i} usp={usp} i={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
