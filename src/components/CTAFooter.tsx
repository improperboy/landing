import { useFadeInOut } from '../lib/hooks'

export function CTA() {
  const { ref, visible } = useFadeInOut(0.2, 0.05)

  return (
    <section
      style={{
        background: 'var(--bg)',
        padding: 'clamp(80px,12vw,160px) 32px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        ref={ref}
        style={{
          maxWidth: 800,
          margin: '0 auto',
          textAlign: 'center',
          position: 'relative',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition:
            'opacity 0.8s cubic-bezier(.16,1,.3,1), transform 0.8s cubic-bezier(.16,1,.3,1)',
        }}
      >
        {/* glow */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 500,
            height: 300,
            background: 'radial-gradient(ellipse, rgba(129,140,248,0.12) 0%, transparent 70%)',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h2
            style={{
              fontSize: 'clamp(32px,5vw,60px)',
              fontWeight: 900,
              color: 'var(--text)',
              letterSpacing: '-0.045em',
              lineHeight: 1.05,
              marginBottom: 18,
            }}
          >
            Your next hackathon
            <br />
            <span
              style={{
                background: 'linear-gradient(100deg,#818cf8 0%,#e879f9 50%,#fb923c 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              starts here.
            </span>
          </h2>
          <p
            style={{
              fontSize: 17,
              color: 'var(--text-faint)',
              maxWidth: 440,
              margin: '0 auto 40px',
              lineHeight: 1.7,
              letterSpacing: '-0.01em',
            }}
          >
            Join 120+ organizers running their hackathons as one connected system. Free for small
            events, no credit card required.
          </p>
          <div
            style={{
              display: 'flex',
              gap: 14,
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            <button
              style={{
                fontSize: 15,
                fontWeight: 700,
                color: '#fff',
                background: 'linear-gradient(135deg,#818cf8 0%,#e879f9 100%)',
                border: 'none',
                borderRadius: 12,
                padding: '15px 32px',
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
              Host an event →
            </button>
            <button
              style={{
                fontSize: 15,
                fontWeight: 600,
                color: 'var(--text-muted)',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-strong)',
                borderRadius: 12,
                padding: '15px 32px',
                cursor: 'pointer',
                letterSpacing: '-0.02em',
                transition: 'background 0.2s, color 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--bg-card-hover)'
                e.currentTarget.style.color = 'var(--text)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--bg-card)'
                e.currentTarget.style.color = 'var(--text-muted)'
              }}
            >
              Book a demo
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

const FOOTER_LINKS = {
  Product: ['Features', 'Pricing', 'Team Matching', 'Judging', 'Changelog'],
  Company: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
  Resources: ['Documentation', 'Organizer Guide', 'Community', 'Status', 'Security'],
  Legal: ['Privacy', 'Terms', 'DPA', 'Accessibility', 'GDPR'],
}

export function Footer() {
  return (
    <footer
      style={{
        background: 'var(--bg)',
        borderTop: '1px solid var(--divider)',
        padding: '64px 32px 40px',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr repeat(4, 1fr)',
            gap: 40,
            marginBottom: 48,
          }}
          className="footer-grid"
        >
          {/* brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 8,
                  background: 'linear-gradient(135deg, #818cf8, #e879f9)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 14,
                  fontWeight: 900,
                  color: '#fff',
                }}
              >
                H
              </div>
              <span
                style={{
                  fontSize: 17,
                  fontWeight: 800,
                  color: 'var(--text)',
                  letterSpacing: '-0.04em',
                }}
              >
                HackMate
              </span>
            </div>
            <p
              style={{
                fontSize: 13.5,
                color: 'var(--text-faint)',
                lineHeight: 1.7,
                maxWidth: 240,
                letterSpacing: '-0.01em',
              }}
            >
              The hackathon platform built around the entire event lifecycle — from team
              formation through judging — as one connected system.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              {['𝕏', 'in', 'GH', 'D'].map((s) => (
                <div
                  key={s}
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 12,
                    fontWeight: 700,
                    color: 'var(--text-faint)',
                    cursor: 'pointer',
                    transition: 'background 0.2s, color 0.2s, border-color 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--bg-card-hover)'
                    e.currentTarget.style.color = 'var(--text)'
                    e.currentTarget.style.borderColor = 'var(--border-strong)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'var(--bg-card)'
                    e.currentTarget.style.color = 'var(--text-faint)'
                    e.currentTarget.style.borderColor = 'var(--border)'
                  }}
                >
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* link columns */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 10,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--text-ghost)',
                  fontWeight: 700,
                  marginBottom: 16,
                }}
              >
                {heading}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {links.map((link) => (
                  <a
                    key={link}
                    href="#"
                    style={{
                      fontSize: 13.5,
                      color: 'var(--text-dim)',
                      textDecoration: 'none',
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.color = 'var(--text)')}
                    onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'var(--text-dim)')}
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            height: 1,
            background: 'var(--divider)',
            marginBottom: 24,
          }}
        />
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <span style={{ fontSize: 12.5, color: 'var(--text-ghost)' }}>
            © 2025 HackMate. All rights reserved.
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: '#22c55e',
                boxShadow: '0 0 8px #22c55e',
              }}
            />
            <span style={{ fontSize: 12.5, color: 'var(--text-faint)' }}>
              All systems operational
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 480px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  )
}
