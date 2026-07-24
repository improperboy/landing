import { useEffect, useRef, useState } from 'react'

export function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 })
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!heroRef.current) return
      const rect = heroRef.current.getBoundingClientRect()
      setMousePos({
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      })
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const orb1X = 20 + mousePos.x * 8
  const orb1Y = 15 + mousePos.y * 8
  const orb2X = 65 - mousePos.x * 8
  const orb2Y = 55 - mousePos.y * 8

  return (
    <section
      ref={heroRef}
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: 'var(--bg)',
        padding: '120px 32px 80px',
      }}
    >
      {/* noise texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
          opacity: 'var(--noise-opacity)',
          pointerEvents: 'none',
        }}
      />

      {/* ambient orbs */}
      <div
        style={{
          position: 'absolute',
          width: 700,
          height: 700,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(129,140,248,0.18) 0%, transparent 70%)',
          left: `${orb1X}%`,
          top: `${orb1Y}%`,
          transform: 'translate(-50%, -50%)',
          transition: 'left 0.8s cubic-bezier(.25,.46,.45,.94), top 0.8s cubic-bezier(.25,.46,.45,.94)',
          pointerEvents: 'none',
          filter: 'blur(8px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(232,121,249,0.14) 0%, transparent 70%)',
          left: `${orb2X}%`,
          top: `${orb2Y}%`,
          transform: 'translate(-50%, -50%)',
          transition: 'left 1s cubic-bezier(.25,.46,.45,.94), top 1s cubic-bezier(.25,.46,.45,.94)',
          pointerEvents: 'none',
          filter: 'blur(12px)',
        }}
      />

      {/* grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 40%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 40%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* badge */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          background: 'rgba(129,140,248,0.08)',
          border: '1px solid rgba(129,140,248,0.25)',
          borderRadius: 100,
          padding: '6px 14px 6px 8px',
          marginBottom: 36,
          position: 'relative',
          zIndex: 2,
        }}
      >
        <span
          style={{
            background: 'linear-gradient(135deg, #818cf8, #e879f9)',
            borderRadius: 100,
            padding: '2px 10px',
            fontFamily: "'Space Mono', monospace",
            fontSize: 10,
            fontWeight: 700,
            color: '#fff',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}
        >
          New
        </span>
        <span style={{ fontSize: 12.5, color: 'var(--text-muted)', letterSpacing: '-0.01em' }}>
          The hackathon platform built for the whole event — now in public beta
        </span>
        <span style={{ color: '#818cf8', fontSize: 13 }}>→</span>
      </div>

      {/* headline */}
      <h1
        style={{
          position: 'relative',
          zIndex: 2,
          fontSize: 'clamp(42px, 7.5vw, 92px)',
          fontWeight: 900,
          lineHeight: 1.0,
          letterSpacing: '-0.045em',
          color: 'var(--text)',
          textAlign: 'center',
          maxWidth: 900,
          marginBottom: 0,
        }}
      >
        Run your hackathon
        <br />
        <span
          style={{
            background: 'linear-gradient(100deg, #818cf8 10%, #e879f9 55%, #fb923c 90%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          as one connected system.
        </span>
      </h1>

      {/* subhead */}
      <p
        style={{
          position: 'relative',
          zIndex: 2,
          fontSize: 'clamp(15px, 2vw, 19px)',
          color: 'var(--text-dim)',
          textAlign: 'center',
          maxWidth: 560,
          lineHeight: 1.7,
          marginTop: 28,
          marginBottom: 48,
          letterSpacing: '-0.01em',
        }}
      >
        Registration, team formation, scheduling, submissions, judging, and results — all in one
        flow. No more Google Forms, Discord channels, and 3am spreadsheet panic.
      </p>

      {/* CTA row */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          gap: 14,
          flexWrap: 'wrap',
          justifyContent: 'center',
          marginBottom: 80,
        }}
      >
        <button
          style={{
            fontSize: 14.5,
            fontWeight: 700,
            color: '#fff',
            background: 'linear-gradient(135deg, #818cf8 0%, #e879f9 100%)',
            border: 'none',
            borderRadius: 12,
            padding: '14px 28px',
            cursor: 'pointer',
            letterSpacing: '-0.02em',
            boxShadow: '0 0 40px rgba(129,140,248,0.4), inset 0 1px 0 rgba(255,255,255,0.15)',
            transition: 'transform 0.15s, box-shadow 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)'
            e.currentTarget.style.boxShadow =
              '0 0 60px rgba(129,140,248,0.55), inset 0 1px 0 rgba(255,255,255,0.15)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow =
              '0 0 40px rgba(129,140,248,0.4), inset 0 1px 0 rgba(255,255,255,0.15)'
          }}
        >
          Host an event
        </button>
        <button
          style={{
            fontSize: 14.5,
            fontWeight: 600,
            color: 'var(--text-muted)',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-strong)',
            borderRadius: 12,
            padding: '14px 28px',
            cursor: 'pointer',
            letterSpacing: '-0.02em',
            transition: 'background 0.0s, border-color 0.2s, color 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'var(--bg-card-hover)'
            e.currentTarget.style.borderColor = 'var(--text-faint)'
            e.currentTarget.style.color = 'var(--text)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'var(--bg-card)'
            e.currentTarget.style.borderColor = 'var(--border-strong)'
            e.currentTarget.style.color = 'var(--text-muted)'
          }}
        >
          See how it works ▸
        </button>
      </div>

      {/* social proof */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {['A', 'B', 'C', 'D', 'E'].map((l, i) => (
            <div
              key={l}
              style={{
                width: 30,
                height: 30,
                borderRadius: '50%',
                border: `2px solid var(--bg)`,
                background: `hsl(${220 + i * 30}, 70%, 55%)`,
                marginLeft: i === 0 ? 0 : -8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 11,
                fontWeight: 700,
                color: '#fff',
              }}
            >
              {l}
            </div>
          ))}
        </div>
        <div style={{ width: 1, height: 20, background: 'var(--divider)' }} />
        <span style={{ fontSize: 13, color: 'var(--text-dim)', letterSpacing: '-0.01em' }}>
          Trusted by <strong style={{ color: 'var(--text-muted)', fontWeight: 700 }}>120+</strong>{' '}
          hackathon organizers
        </span>
        <div style={{ width: 1, height: 20, background: 'var(--divider)' }} />
        <div style={{ display: 'flex', gap: 3 }}>
          {[1, 2, 3, 4, 5].map((s) => (
            <span key={s} style={{ color: '#fbbf24', fontSize: 13 }}>
              ★
            </span>
          ))}
        </div>
        <span style={{ fontSize: 13, color: 'var(--text-dim)' }}>4.9/5</span>
      </div>

      {/* hero product mockup */}
      <div style={{ position: 'relative', zIndex: 2, marginTop: 72, width: '100%', maxWidth: 900 }}>
        <div
          style={{
            position: 'absolute',
            bottom: -40,
            left: '50%',
            transform: 'translateX(-50%)',
            width: '60%',
            height: 80,
            background: 'radial-gradient(ellipse, rgba(129,140,248,0.3) 0%, transparent 70%)',
            filter: 'blur(20px)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 20,
            overflow: 'hidden',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          {/* window chrome */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '14px 20px',
              borderBottom: '1px solid var(--divider)',
              background: 'var(--bg-card)',
            }}
          >
            {['#ef4444', '#f59e0b', '#22c55e'].map((c) => (
              <div key={c} style={{ width: 11, height: 11, borderRadius: '50%', background: c, opacity: 0.8 }} />
            ))}
            <div
              style={{
                marginLeft: 12,
                background: 'var(--bg-card-hover)',
                border: '1px solid var(--border)',
                borderRadius: 6,
                padding: '4px 40px',
                fontFamily: "'Space Mono', monospace",
                fontSize: 11,
                color: 'var(--text-faint)',
              }}
            >
              hackmate.io/events/nexhack-2025
            </div>
          </div>

          {/* mock UI */}
          <div style={{ padding: '28px 28px 36px', minHeight: 200 }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              {/* sidebar */}
              <div style={{ width: 160, flexShrink: 0 }}>
                {['Dashboard', 'Registrations', 'Teams', 'Submissions', 'Judging', 'Settings'].map((item, i) => (
                  <div
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '9px 12px',
                      borderRadius: 8,
                      marginBottom: 2,
                      background: i === 1 ? 'rgba(129,140,248,0.12)' : 'transparent',
                      border: i === 1 ? '1px solid rgba(129,140,248,0.2)' : '1px solid transparent',
                    }}
                  >
                    <div
                      style={{
                        width: 16,
                        height: 16,
                        borderRadius: 4,
                        background:
                          i === 1 ? 'linear-gradient(135deg,#818cf8,#e879f9)' : 'var(--border-strong)',
                      }}
                    />
                    <span
                      style={{
                        fontSize: 12,
                        color: i === 1 ? '#c4b5fd' : 'var(--text-faint)',
                        fontWeight: i === 1 ? 600 : 400,
                      }}
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* main area */}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
                  {[
                    { label: 'Registered', value: '342', delta: '+18 today', color: '#818cf8' },
                    { label: 'Teams formed', value: '78', delta: '62% full', color: '#e879f9' },
                    { label: 'Submissions', value: '0', delta: 'opens 6pm', color: '#22d3ee' },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      style={{
                        flex: 1,
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border)',
                        borderRadius: 10,
                        padding: '14px 16px',
                      }}
                    >
                      <div
                        style={{
                          fontFamily: "'Space Mono', monospace",
                          fontSize: 10,
                          color: 'var(--text-faint)',
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          marginBottom: 8,
                        }}
                      >
                        {stat.label}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                        <span
                          style={{
                            fontSize: 22,
                            fontWeight: 800,
                            color: 'var(--text)',
                            letterSpacing: '-0.04em',
                          }}
                        >
                          {stat.value}
                        </span>
                        <span style={{ fontSize: 11, color: stat.color, fontWeight: 600 }}>
                          {stat.delta}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* event timeline */}
                <div
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: 10,
                    padding: '16px',
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 10,
                      color: 'var(--text-faint)',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      marginBottom: 14,
                    }}
                  >
                    Event timeline
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {[
                      { stage: 'Registration', status: 'Complete', color: '#22c55e' },
                      { stage: 'Team formation', status: 'In progress', color: '#fbbf24' },
                      { stage: 'Building', status: 'Upcoming', color: 'var(--text-ghost)' },
                      { stage: 'Submissions', status: 'Upcoming', color: 'var(--text-ghost)' },
                      { stage: 'Judging', status: 'Upcoming', color: 'var(--text-ghost)' },
                    ].map((s, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div
                          style={{
                            width: 10,
                            height: 10,
                            borderRadius: '50%',
                            background: s.color,
                            boxShadow: s.status === 'In progress' ? `0 0 8px ${s.color}` : 'none',
                          }}
                        />
                        <span style={{ fontSize: 12, color: 'var(--text-muted)', flex: 1 }}>
                          {s.stage}
                        </span>
                        <span
                          style={{
                            fontFamily: "'Space Mono', monospace",
                            fontSize: 10,
                            color: s.color,
                          }}
                        >
                          {s.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* scroll hint */}
      <div
        style={{
          position: 'absolute',
          bottom: 32,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          zIndex: 2,
        }}
      >
        <span
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 10,
            letterSpacing: '0.15em',
            color: 'var(--text-ghost)',
            textTransform: 'uppercase',
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: 1,
            height: 36,
            background: 'linear-gradient(180deg, #818cf8, transparent)',
            animation: 'scrollPulse 2s ease-in-out infinite',
          }}
        />
      </div>
    </section>
  )
}
