import { useEffect, useState } from 'react'

const NAV_LINKS = ['Features', 'How it works', 'Pricing', 'Testimonials', 'FAQ']

interface NavbarProps {
  theme: 'dark' | 'light'
  toggleTheme: () => void
}

export function Navbar({ theme, toggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'background 0.4s, backdrop-filter 0.4s, border-color 0.4s',
        background: scrolled ? 'var(--nav-bg)' : 'transparent',
        backdropFilter: scrolled ? 'var(--glass-blur)' : 'none',
        WebkitBackdropFilter: scrolled ? 'var(--glass-blur)' : 'none',
        borderBottom: scrolled ? '1px solid var(--nav-border)' : '1px solid transparent',
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '0 32px',
          height: 68,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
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
              letterSpacing: '-0.05em',
              flexShrink:  0,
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

        {/* Desktop links */}
        <nav
          style={{
            display: 'flex',
            gap: 36,
            alignItems: 'center',
          }}
          className="hidden-mobile"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
              style={{
                fontSize: 13.5,
                fontWeight: 500,
                color: 'var(--text-muted)',
                textDecoration: 'none',
                letterSpacing: '-0.01em',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = 'var(--text)')}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'var(--text-muted)')}
            >
              {link}
            </a>
          ))}
        </nav>

        {/* CTA + theme toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }} className="hidden-mobile">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 36,
              height: 36,
              borderRadius: 9,
              background: 'var(--toggle-bg)',
              border: '1px solid var(--toggle-border)',
              cursor: 'pointer',
              fontSize: 16,
              color: 'var(--text-muted)',
              transition: 'background 0.2s, color 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--toggle-hover)'
              e.currentTarget.style.color = 'var(--text)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'var(--toggle-bg)'
              e.currentTarget.style.color = 'var(--text-muted)'
            }}
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <button
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: 'var(--text-muted)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px 12px',
              letterSpacing: '-0.01em',
            }}
          >
            Sign in
          </button>
          <button
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: '#fff',
              background: 'linear-gradient(135deg, #818cf8 0%, #e879f9 100%)',
              border: 'none',
              borderRadius: 9,
              padding: '9px 18px',
              cursor: 'pointer',
              letterSpacing: '-0.01em',
              boxShadow: '0 0 24px rgba(129,140,248,0.35)',
              transition: 'box-shadow 0.2s, transform 0.15s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 0 40px rgba(129,140,248,0.55)'
              e.currentTarget.style.transform = 'translateY(-1px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 0 24px rgba(129,140,248,0.35)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            Host an event →
          </button>
        </div>

        {/* Mobile: toggle + hamburger */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }} className="show-mobile">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 36,
              height: 36,
              borderRadius: 9,
              background: 'var(--toggle-bg)',
              border: '1px solid var(--toggle-border)',
              cursor: 'pointer',
              fontSize: 16,
              color: 'var(--text-muted)',
            }}
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: 'flex',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 6,
              color: 'var(--text-muted)',
              fontSize: 22,
            }}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            background: 'var(--nav-bg)',
            backdropFilter: 'var(--glass-blur)',
            borderBottom: '1px solid var(--nav-border)',
            padding: '16px 32px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setMenuOpen(false)}
              style={{
                fontSize: 15,
                fontWeight: 500,
                color: 'var(--text-muted)',
                textDecoration: 'none',
              }}
            >
              {link}
            </a>
          ))}
          <button
            style={{
              marginTop: 8,
              fontSize: 14,
              fontWeight: 600,
              color: '#fff',
              background: 'linear-gradient(135deg, #818cf8, #e879f9)',
              border: 'none',
              borderRadius: 9,
              padding: '11px 20px',
              cursor: 'pointer',
            }}
          >
            Host an event →
          </button>
        </div>
      )}
    </header>
  )
}
