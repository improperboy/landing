const LOGOS = [
  'NexHack',
  'ISRO',
  'Bharatiya Antariksh',
  'HackMIT',
  'DevPost',
  'MLH',
  'HackClub',
  'AngelHack',
  'SmartIndia',
  'Hackverse',
]

export function LogoCloud() {
  return (
    <section
      style={{
        background: 'var(--bg)',
        padding: '48px 0 56px',
        borderTop: '1px solid var(--divider)',
        borderBottom: '1px solid var(--divider)',
        overflow: 'hidden',
      }}
    >
      <p
        style={{
          textAlign: 'center',
          fontFamily: "'Space Mono', monospace",
          fontSize: 10,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'var(--text-faint)',
          marginBottom: 32,
        }}
      >
        Powering hackathons at universities, communities, and institutions
      </p>
      <div
        style={{
          position: 'relative',
          maskImage:
            'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)',
          WebkitMaskImage:
            'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)',
        }}
      >
        <div className="marquee-track" style={{ gap: 56 }}>
          {[...LOGOS, ...LOGOS].map((logo, i) => (
            <span
              key={i}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: '-0.04em',
                color: 'var(--text-faint)',
                whiteSpace: 'nowrap',
                opacity: 0.7,
                transition: 'opacity 0.2s, color 0.2s',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = '1'
                e.currentTarget.style.color = 'var(--text)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = '0.7'
                e.currentTarget.style.color = 'var(--text-faint)'
              }}
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
