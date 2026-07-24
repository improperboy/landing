import { useState } from 'react'
import { useVisible, useFadeInOut } from '../lib/hooks'

const PLANS = [
  {
    name: 'Community',
    price: { monthly: 0, yearly: 0 },
    description: 'For small hackathons and first-time organizers.',
    features: [
      'Up to 50 participants',
      '1 active event',
      'Team formation & matching',
      'Submission portal',
      'Basic judging rubric',
      'Community support',
    ],
    cta: 'Start for free',
    highlighted: false,
    color: '#818cf8',
  },
  {
    name: 'Pro',
    price: { monthly: 49, yearly: 39 },
    description: 'For growing hackathons and recurring events.',
    features: [
      'Up to 500 participants',
      'Unlimited events',
      'Skill-based team matching',
      'Custom tracks & rubrics',
      'Live organizer dashboard',
      'Autosave submissions',
      'Reusable event records',
      'Priority support',
    ],
    cta: 'Start 14-day trial',
    highlighted: true,
    color: '#e879f9',
  },
  {
    name: 'Institution',
    price: { monthly: null, yearly: null },
    description: 'For universities and large-scale hackathons.',
    features: [
      'Unlimited participants',
      'Multi-event analytics',
      'Institutional memory',
      'SSO & SAML',
      'Custom branding',
      'Dedicated support + SLA',
      'On-prem / VPC deploy',
      'Training & onboarding',
    ],
    cta: 'Contact sales',
    highlighted: false,
    color: '#22d3ee',
  },
]

function PriceDisplay({
  plan,
  billing,
}: {
  plan: (typeof PLANS)[number]
  billing: 'monthly' | 'yearly'
}) {
  if (plan.price.monthly === null) {
    return (
      <span style={{ fontSize: 'clamp(32px,4vw,44px)', fontWeight: 900, color: 'var(--text)' }}>
        Custom
      </span>
    )
  }
  if (plan.price.monthly === 0) {
    return (
      <span style={{ fontSize: 'clamp(32px,4vw,44px)', fontWeight: 900, color: 'var(--text)' }}>
        Free
      </span>
    )
  }
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
      <span style={{ fontSize: 'clamp(32px,4vw,44px)', fontWeight: 900, color: 'var(--text)' }}>
        ${billing === 'monthly' ? plan.price.monthly : plan.price.yearly}
      </span>
      <span style={{ fontSize: 15, color: 'var(--text-faint)' }}>/ event</span>
    </div>
  )
}

function PricingCard({
  plan,
  billing,
  index,
}: {
  plan: (typeof PLANS)[number]
  billing: 'monthly' | 'yearly'
  index: number
}) {
  const { ref, visible } = useVisible(0.1)
  return (
    <div
      ref={ref}
      style={{
        position: 'relative',
        background: plan.highlighted ? 'var(--bg-elev)' : 'var(--bg-card)',
        border: `1px solid ${plan.highlighted ? plan.color + '50' : 'var(--border)'}`,
        borderRadius: 20,
        padding: '32px 28px',
        display: 'flex',
        flexDirection: 'column',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(28px)',
        transition: `opacity 0.6s ${index * 0.1}s cubic-bezier(.16,1,.3,1), transform 0.6s ${index * 0.1}s cubic-bezier(.16,1,.3,1)`,
        boxShadow: plan.highlighted
          ? `0 0 60px ${plan.color}15, var(--shadow-hover)`
          : 'var(--shadow-soft)',
        overflow: 'hidden',
      }}
    >
      {plan.highlighted && (
        <>
          <div
            style={{
              position: 'absolute',
              top: -40,
              right: -40,
              width: 140,
              height: 140,
              borderRadius: '50%',
              background: `radial-gradient(circle, ${plan.color}20 0%, transparent 70%)`,
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 20,
              right: 20,
              fontFamily: "'Space Mono', monospace",
              fontSize: 9,
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#fff',
              background: `linear-gradient(135deg, ${plan.color}, #e879f9)`,
              borderRadius: 100,
              padding: '4px 12px',
            }}
          >
            Most popular
          </div>
        </>
      )}

      <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--text)', marginBottom: 6 }}>
        {plan.name}
      </div>
      <p style={{ fontSize: 13.5, color: 'var(--text-dim)', marginBottom: 24, lineHeight: 1.5 }}>
        {plan.description}
      </p>

      <div style={{ marginBottom: 28 }}>
        <PriceDisplay plan={plan} billing={billing} />
        {plan.price.monthly !== null && plan.price.monthly > 0 && billing === 'yearly' && (
          <div
            style={{
              marginTop: 6,
              fontSize: 12,
              color: plan.color,
              fontWeight: 600,
            }}
          >
            Billed annually — save 20%
          </div>
        )}
      </div>

      <button
        style={{
          fontSize: 14,
          fontWeight: 700,
          color: plan.highlighted ? '#fff' : 'var(--text)',
          background: plan.highlighted
            ? `linear-gradient(135deg, ${plan.color}, #e879f9)`
            : 'var(--bg-card-hover)',
          border: plan.highlighted ? 'none' : '1px solid var(--border-strong)',
          borderRadius: 11,
          padding: '12px 24px',
          cursor: 'pointer',
          marginBottom: 28,
          transition: 'transform 0.15s, box-shadow 0.2s',
          boxShadow: plan.highlighted ? `0 0 32px ${plan.color}35` : 'none',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)'
          if (plan.highlighted) e.currentTarget.style.boxShadow = `0 0 48px ${plan.color}50`
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)'
          if (plan.highlighted) e.currentTarget.style.boxShadow = `0 0 32px ${plan.color}35`
        }}
      >
        {plan.cta}
      </button>

      <div style={{ height: 1, background: 'var(--divider)', marginBottom: 20 }} />

      <ul
        style={{
          listStyle: 'none',
          padding: 0,
          margin: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          flex: 1,
        }}
      >
        {plan.features.map((feat) => (
          <li
            key={feat}
            style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 13.5 }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 18,
                height: 18,
                borderRadius: 6,
                background: `${plan.color}15`,
                border: `1px solid ${plan.color}30`,
                color: plan.color,
                fontSize: 10,
                fontWeight: 900,
                flexShrink: 0,
                marginTop: 1,
              }}
            >
              ✓
            </span>
            <span style={{ color: 'var(--text-muted)', lineHeight: 1.4 }}>{feat}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Pricing() {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly')
  const { ref, visible } = useFadeInOut(0.2, 0.05)

  return (
    <section
      id="pricing"
      style={{
        background: 'var(--bg)',
        padding: 'clamp(80px,10vw,140px) clamp(24px,6vw,80px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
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
              background: 'rgba(232,121,249,0.08)',
              border: '1px solid rgba(232,121,249,0.2)',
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
                color: '#e879f9',
                textTransform: 'uppercase',
                fontWeight: 700,
              }}
            >
              Pricing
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
            Simple, honest pricing.
            <br />
            <span
              style={{
                background: 'linear-gradient(100deg,#818cf8 0%,#e879f9 50%,#22d3ee 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Priced per event, not per participant.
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
              marginBottom: 32,
            }}
          >
            Start free for small events. Upgrade when you’re ready. Cancel anytime.
          </p>

          {/* billing toggle */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 100,
              padding: 4,
              gap: 4,
            }}
          >
            <button
              onClick={() => setBilling('monthly')}
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: billing === 'monthly' ? '#fff' : 'var(--text-muted)',
                background:
                  billing === 'monthly' ? 'linear-gradient(135deg,#818cf8,#e879f9)' : 'transparent',
                border: 'none',
                borderRadius: 100,
                padding: '8px 18px',
                cursor: 'pointer',
                transition: 'background 0.2s, color 0.2s',
              }}
            >
              Per event
            </button>
            <button
              onClick={() => setBilling('yearly')}
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: billing === 'yearly' ? '#fff' : 'var(--text-muted)',
                background:
                  billing === 'yearly' ? 'linear-gradient(135deg,#818cf8,#e879f9)' : 'transparent',
                border: 'none',
                borderRadius: 100,
                padding: '8px 18px',
                cursor: 'pointer',
                transition: 'background 0.2s, color 0.2s',
              }}
            >
              Annual
              <span
                style={{
                  marginLeft: 6,
                  fontSize: 10,
                  fontWeight: 700,
                  color: billing === 'yearly' ? '#fff' : '#34d399',
                  background: billing === 'yearly' ? 'rgba(255,255,255,0.2)' : 'rgba(52,211,153,0.12)',
                  borderRadius: 100,
                  padding: '1px 7px',
                }}
              >
                -20%
              </span>
            </button>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 16,
            alignItems: 'stretch',
          }}
        >
          {PLANS.map((plan, i) => (
            <PricingCard key={plan.name} plan={plan} billing={billing} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
