import { useFadeInOut } from '../lib/hooks'

const TESTIMONIALS = [
  {
    quote:
      "HackMate replaced our Google Form, Discord team-finding channel, Devpost submission portal, and judging spreadsheet. Our organizers actually slept during the event for the first time.",
    name: 'Priya Nair',
    role: 'Organizer, NexHack 2025',
    avatar: 'P',
    color: '#818cf8',
  },
  {
    quote:
      'The skill-based team matching was a game-changer. No more awkward Discord posts. I found a team with complementary skills in two minutes and we went on to win our track.',
    name: 'Aarav Sharma',
    role: 'Participant, NexHack 2025',
    avatar: 'A',
    color: '#e879f9',
  },
  {
    quote:
      'We ran ISRO\'s Bharatiya Antariksh Hackathon on HackMate and the submission deadline — usually the most stressful 30 minutes — just worked. No broken uploads, no panic.',
    name: 'Dr. Rajesh Kumar',
    role: 'Coordinator, ISRO Hackathon',
    avatar: 'R',
    color: '#22d3ee',
  },
  {
    quote:
      'The live dashboard meant I could see which teams had gone quiet and which tracks were under-subscribed — while there was still time to do something about it.',
    name: 'Sara Khan',
    role: 'Lead Organizer, Hackverse',
    avatar: 'S',
    color: '#34d399',
  },
  {
    quote:
      'Judging was the part I always dreaded. With HackMate\'s structured rubric, every judge scored on the same scale and we could actually explain the results to participants.',
    name: 'Marcus Webb',
    role: 'Judge, SmartIndia Hackathon',
    avatar: 'M',
    color: '#fb923c',
  },
  {
    quote:
      'After three hackathons on HackMate, we have institutional memory. We can see what worked, what tracks were popular, and start the next event from a working system instead of zero.',
    name: 'Diya Patel',
    role: 'Community Lead, HackClub',
    avatar: 'D',
    color: '#a78bfa',
  },
  {
    quote:
      'The submission flow surviving 200 people hitting submit in the last 3 minutes is not something we ever experienced with Devpost. HackMate handled it without a single failed upload.',
    name: 'James Okafor',
    role: 'Organizer, AngelHack Lagos',
    avatar: 'J',
    color: '#f472b6',
  },
  {
    quote:
      'Participants could actually find teammates before the event. That alone changed the quality of projects we saw — teams were more balanced and intentional from the start.',
    name: 'Meera Iyer',
    role: 'Program Lead, HackMIT',
    avatar: 'M',
    color: '#fbbf24',
  },
]

function TestimonialCard({ t }: { t: (typeof TESTIMONIALS)[number] }) {
  return (
    <div
      className="testimonial-card"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 18,
        padding: '24px 22px',
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
        width: 340,
        flexShrink: 0,
        transition: 'border-color 0.25s, box-shadow 0.25s, transform 0.25s',
        cursor: 'default',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = t.color + '50'
        e.currentTarget.style.boxShadow = `0 0 40px ${t.color}14`
        e.currentTarget.style.transform = 'translateY(-4px)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--border)'
        e.currentTarget.style.boxShadow = 'none'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      <div style={{ display: 'flex', gap: 3 }}>
        {[1, 2, 3, 4, 5].map((s) => (
          <span key={s} style={{ color: '#fbbf24', fontSize: 13 }}>
            ★
          </span>
        ))}
      </div>
      <p
        style={{
          fontSize: 14.5,
          color: 'var(--text-muted)',
          lineHeight: 1.7,
          letterSpacing: '-0.01em',
          flex: 1,
          margin: 0,
        }}
      >
        "{t.quote}"
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: '50%',
            background: `linear-gradient(135deg, ${t.color}, ${t.color}80)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 14,
            fontWeight: 800,
            color: '#fff',
            flexShrink: 0,
          }}
        >
          {t.avatar}
        </div>
        <div>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text)' }}>{t.name}</div>
          <div style={{ fontSize: 11.5, color: 'var(--text-faint)' }}>{t.role}</div>
        </div>
      </div>
    </div>
  )
}

function ScrollRow({
  items,
  direction,
  speed,
}: {
  items: (typeof TESTIMONIALS)[number][]
  direction: 'left' | 'right'
  speed: number
}) {
  const animName = direction === 'left' ? 'testimonial-scroll-left' : 'testimonial-scroll-right'
  const doubled = [...items, ...items]

  return (
    <div
      style={{
        overflow: 'hidden',
        maskImage: 'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
        WebkitMaskImage: 'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
      }}
    >
      <div
        className="testimonial-row"
        style={{
          display: 'flex',
          gap: 16,
          width: 'max-content',
          animation: `${animName} ${speed}s linear infinite`,
        }}
      >
        {doubled.map((t, i) => (
          <TestimonialCard key={i} t={t} />
        ))}
      </div>
    </div>
  )
}

export function Testimonials() {
  const { ref, visible } = useFadeInOut(0.2, 0.05)

  const row1 = TESTIMONIALS.slice(0, 4)
  const row2 = TESTIMONIALS.slice(4)

  return (
    <section
      id="testimonials"
      style={{
        background: 'var(--bg)',
        padding: 'clamp(80px,10vw,140px) 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* ambient glow */}
      <div
        style={{
          position: 'absolute',
          top: '40%',
          left: '20%',
          width: 600,
          height: 300,
          background: 'radial-gradient(ellipse, rgba(232,121,249,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '55%',
          right: '15%',
          width: 500,
          height: 300,
          background: 'radial-gradient(ellipse, rgba(129,140,248,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* header */}
      <div
        ref={ref}
        style={{
          maxWidth: 1100,
          margin: '0 auto',
          padding: '0 clamp(24px,6vw,80px)',
          textAlign: 'center',
          marginBottom: 'clamp(48px,7vw,72px)',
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
            background: 'rgba(251,191,36,0.08)',
            border: '1px solid rgba(251,191,36,0.2)',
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
              color: '#fbbf24',
              textTransform: 'uppercase',
              fontWeight: 700,
            }}
          >
            From the community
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
          Don't take our word for it.
          <br />
          <span
            style={{
              background: 'linear-gradient(100deg,#fbbf24 0%,#fb923c 50%,#e879f9 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Take theirs.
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
          120+ hackathon organizers and 15,000+ participants have run their events on HackMate.
          Here's what a few of them have to say.
        </p>
      </div>

      {/* scrolling rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <ScrollRow items={row1} direction="left" speed={40} />
        <ScrollRow items={row2} direction="right" speed={36} />
      </div>

      <style>{`
        @keyframes testimonial-scroll-left {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes testimonial-scroll-right {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
        .testimonial-row:hover {
          animation-play-state: paused !important;
        }
        .testimonial-card:hover {
          animation-play-state: paused !important;
        }
      `}</style>
    </section>
  )
}
