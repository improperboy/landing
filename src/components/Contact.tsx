import { useRef, useState } from 'react'
import { useFadeInOut } from '../lib/hooks'

type Status = 'idle' | 'loading' | 'success'

const CONTACT_INFO = [
  { icon: '✦', label: 'Email', value: 'hello@hackmate.io', color: '#818cf8' },
  { icon: '◈', label: 'Discord', value: 'discord.gg/hackmate', color: '#a78bfa' },
  { icon: '◉', label: 'Office', value: 'Remote-first, worldwide', color: '#22d3ee' },
]

function Field({
  id,
  label,
  type = 'text',
  textarea = false,
  value,
  onChange,
  error,
}: {
  id: string
  label: string
  type?: string
  textarea?: boolean
  value: string
  onChange: (v: string) => void
  error?: string
}) {
  const [focused, setFocused] = useState(false)
  const active = focused || value.length > 0

  const baseStyle: React.CSSProperties = {
    width: '100%',
    background: 'var(--bg-card)',
    border: `1px solid ${error ? '#f87171' : focused ? 'rgba(129,140,248,0.5)' : 'var(--border)'}`,
    borderRadius: 12,
    padding: '22px 16px 10px',
    fontSize: 15,
    color: 'var(--text)',
    outline: 'none',
    transition: 'border-color 0.25s, box-shadow 0.25s, background 0.25s',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    boxShadow: focused ? '0 0 0 3px rgba(129,140,248,0.1)' : 'none',
  }

  return (
    <div style={{ position: 'relative' }}>
      {textarea ? (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          rows={4}
          style={{ ...baseStyle, resize: 'none', minHeight: 120 }}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={baseStyle}
        />
      )}
      <label
        htmlFor={id}
        style={{
          position: 'absolute',
          left: 16,
          top: active ? 8 : 18,
          fontSize: active ? 10 : 15,
          fontWeight: active ? 600 : 400,
          color: active ? (error ? '#f87171' : '#818cf8') : 'var(--text-faint)',
          pointerEvents: 'none',
          transition: 'top 0.2s cubic-bezier(.16,1,.3,1), font-size 0.2s, color 0.2s',
          fontFamily: active ? "'Space Mono', monospace" : 'inherit',
          letterSpacing: active ? '0.08em' : '-0.01em',
          textTransform: active ? 'uppercase' : 'none',
        }}
      >
        {label}
      </label>
      <div
        style={{
          maxHeight: error ? 24 : 0,
          overflow: 'hidden',
          transition: 'max-height 0.2s ease',
        }}
      >
        <span style={{ fontSize: 12, color: '#f87171', paddingLeft: 4 }}>{error}</span>
      </div>
    </div>
  )
}

export function Contact() {
  const { ref, visible } = useFadeInOut(0.15, 0.05)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const validate = () => {
    const e: Record<string, string> = {}
    if (!name.trim()) e.name = 'Please enter your name'
    if (!email.trim()) e.email = 'Please enter your email'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Enter a valid email address'
    if (!message.trim()) e.message = 'Please tell us a bit more'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    setStatus('loading')
    // Frontend-only: simulate a submission
    timerRef.current = setTimeout(() => {
      setStatus('success')
      setName('')
      setEmail('')
      setMessage('')
      timerRef.current = setTimeout(() => setStatus('idle'), 4000)
    }, 1400)
  }

  return (
    <section
      id="contact"
      style={{
        background: 'var(--bg)',
        padding: 'clamp(80px,10vw,140px) 32px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* ambient glows */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: 500,
          height: 400,
          background: 'radial-gradient(ellipse, rgba(129,140,248,0.07) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '5%',
          right: '10%',
          width: 450,
          height: 350,
          background: 'radial-gradient(ellipse, rgba(232,121,249,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div
        ref={ref}
        style={{
          maxWidth: 1040,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1.2fr',
          gap: 56,
          alignItems: 'start',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s cubic-bezier(.16,1,.3,1), transform 0.8s cubic-bezier(.16,1,.3,1)',
        }}
        className="contact-grid"
      >
        {/* LEFT — info column */}
        <div>
          <div
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 10,
              letterSpacing: '0.2em',
              color: '#818cf8',
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            Contact us
          </div>
          <h2
            style={{
              fontSize: 'clamp(30px,4.5vw,52px)',
              fontWeight: 900,
              color: 'var(--text)',
              letterSpacing: '-0.045em',
              lineHeight: 1.05,
              marginBottom: 20,
            }}
          >
            Let's talk about
            <br />
            <span
              style={{
                background: 'linear-gradient(100deg,#818cf8 0%,#e879f9 50%,#22d3ee 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              your next event.
            </span>
          </h2>
          <p
            style={{
              fontSize: 16,
              color: 'var(--text-faint)',
              lineHeight: 1.7,
              letterSpacing: '-0.01em',
              maxWidth: 380,
              marginBottom: 40,
            }}
          >
            Whether you're running a 30-person internal hackathon or a 3,000-person international
            event, we'd love to help. Reach out and we'll get back within one business day.
          </p>

          {/* contact info items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {CONTACT_INFO.map((item, i) => (
              <div
                key={item.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateX(0)' : 'translateX(-20px)',
                  transition: `opacity 0.6s ${0.3 + i * 0.12}s ease, transform 0.6s ${0.3 + i * 0.12}s cubic-bezier(.16,1,.3,1)`,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: `${item.color}12`,
                    border: `1px solid ${item.color}30`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 16,
                    color: item.color,
                    flexShrink: 0,
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 9,
                      letterSpacing: '0.14em',
                      color: 'var(--text-ghost)',
                      textTransform: 'uppercase',
                      marginBottom: 2,
                    }}
                  >
                    {item.label}
                  </div>
                  <div style={{ fontSize: 14, color: 'var(--text-muted)', fontWeight: 500 }}>
                    {item.value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — form card */}
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 20,
            padding: '32px 28px',
            backdropFilter: 'var(--glass-blur)',
            WebkitBackdropFilter: 'var(--glass-blur)',
            boxShadow: 'var(--shadow-card)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* gradient top border accent */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 2,
              background:
                'linear-gradient(90deg, transparent, rgba(129,140,248,0.5), rgba(232,121,249,0.5), transparent)',
            }}
          />

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <Field id="name" label="Your name" value={name} onChange={setName} error={errors.name} />
            <Field
              id="email"
              label="Email address"
              type="email"
              value={email}
              onChange={setEmail}
              error={errors.email}
            />
            <Field
              id="message"
              label="Tell us about your event"
              textarea
              value={message}
              onChange={setMessage}
              error={errors.message}
            />

            {/* submit button */}
            <button
              type="submit"
              disabled={status === 'loading' || status === 'success'}
              style={{
                marginTop: 4,
                fontSize: 15,
                fontWeight: 700,
                color: '#fff',
                background:
                  status === 'success'
                    ? 'linear-gradient(135deg,#34d399 0%,#22d3ee 100%)'
                    : 'linear-gradient(135deg,#818cf8 0%,#e879f9 100%)',
                border: 'none',
                borderRadius: 12,
                padding: '15px 32px',
                cursor: status === 'idle' ? 'pointer' : 'default',
                letterSpacing: '-0.02em',
                boxShadow:
                  status === 'success'
                    ? '0 0 40px rgba(52,211,153,0.4)'
                    : '0 0 40px rgba(129,140,248,0.3)',
                transition: 'transform 0.15s, box-shadow 0.25s, background 0.4s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                minHeight: 50,
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={(e) => {
                if (status === 'idle') {
                  e.currentTarget.style.transform = 'translateY(-2px)'
                  e.currentTarget.style.boxShadow = '0 0 60px rgba(129,140,248,0.5)'
                }
              }}
              onMouseLeave={(e) => {
                if (status === 'idle') {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = '0 0 40px rgba(129,140,248,0.3)'
                }
              }}
            >
              {status === 'loading' && (
                <>
                  <span
                    className="contact-spinner"
                    style={{
                      width: 16,
                      height: 16,
                      border: '2px solid rgba(255,255,255,0.3)',
                      borderTopColor: '#fff',
                      borderRadius: '50%',
                      display: 'inline-block',
                    }}
                  />
                  Sending...
                </>
              )}
              {status === 'success' && (
                <>
                  <span style={{ fontSize: 18, lineHeight: 1 }}>✓</span>
                  Message sent!
                </>
              )}
              {status === 'idle' && <>Send message →</>}
            </button>

            {/* success banner */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: status === 'success' ? '14px 16px' : '0 16px',
                background: 'rgba(52,211,153,0.08)',
                border: `1px solid ${status === 'success' ? 'rgba(52,211,153,0.3)' : 'transparent'}`,
                borderRadius: 10,
                maxHeight: status === 'success' ? 60 : 0,
                overflow: 'hidden',
                opacity: status === 'success' ? 1 : 0,
                transition: 'max-height 0.35s ease, opacity 0.3s ease, padding 0.35s ease',
              }}
            >
              <span style={{ fontSize: 16, color: '#34d399' }}>✓</span>
              <span style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>
                Thanks! We'll get back to you within one business day.
              </span>
            </div>
          </form>
        </div>
      </div>

      <style>{`
        @keyframes contact-spin {
          to { transform: rotate(360deg); }
        }
        .contact-spinner {
          animation: contact-spin 0.7s linear infinite;
        }
        @media (max-width: 860px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  )
}
