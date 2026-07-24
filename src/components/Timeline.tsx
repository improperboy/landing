import { useEffect, useRef, useState } from 'react'

const FEATURES = [
  {
    icon: '⬡',
    oneLiner: 'One connected system — not five tools duct-taped together',
    title: 'One connected system',
    body: 'Team data, submission data, and judging data all reference the same underlying event. No manual reconciliation, no "wait, which spreadsheet is the current one," and no information that only exists in someone\'s DMs.',
    color: '#818cf8',
  },
  {
    icon: '◎',
    oneLiner: 'Skill-based team matching — no more awkward Discord posts',
    title: 'Skill-based team matching',
    body: 'Participants find teammates based on complementary skills and shared track interest — so a frontend dev and a backend dev in the AI/ML track get matched, not two people who both only know CSS.',
    color: '#a78bfa',
  },
  {
    icon: '◈',
    oneLiner: 'Live organizer dashboard — see problems before they happen',
    title: 'Live organizer dashboard',
    body: 'See the real-time state of your event — registrations, team formation progress, submission status, judging progress — as it happens, instead of finding out about a problem when a participant complains.',
    color: '#e879f9',
  },
  {
    icon: '◆',
    oneLiner: 'Submissions that don\u2019t break under deadline pressure',
    title: 'Reliable submissions',
    body: 'The hardest 30 minutes of any hackathon is the submission deadline. HackMate is designed with that specific failure mode in mind — autosave, clear requirements per track, and a deadline system that doesn\'t quietly fail under load.',
    color: '#f472b6',
  },
  {
    icon: '◉',
    oneLiner: 'Structured, consistent judging with explainable results',
    title: 'Structured judging',
    body: 'A shared rubric, consistent scoring scale, and traceable scoring flow mean results can actually be explained, not just announced. Every team is measured against the same criteria.',
    color: '#22d3ee',
  },
  {
    icon: '◭',
    oneLiner: 'Reusable event records — start from a working system, not zero',
    title: 'Reusable event records',
    body: 'Winners, feedback, and a full record of the event that organizers can actually reuse for the next one — instead of starting from a blank spreadsheet every time.',
    color: '#34d399',
  },
  {
    icon: '◇',
    oneLiner: 'Built around the actual hackathon timeline, not adapted from something else',
    title: 'Built for hackathons',
    body: 'The product\'s structure mirrors the real sequence of an event — register, team up, build, submit, judge, results — instead of a generic dashboard with "features" scattered across it.',
    color: '#fb923c',
  },
  {
    icon: '◐',
    oneLiner: 'Made by someone who\u2019s been on both sides of the table',
    title: 'Made from experience',
    body: 'The product decisions come from direct hackathon experience — as a participant navigating team formation and submission stress, and as someone building for events like ISRO\'s Bharatiya Antariksh Hackathon and NexHack.',
    color: '#fbbf24',
  },
]

const HALF = 220  // half-height of each slot (above/below center line)
const GAP = 36    // spacing between card edge and the center dot

function ExpandedContent({
  feature,
  expanded,
  isAbove,
}: {
  feature: (typeof FEATURES)[number]
  expanded: boolean
  isAbove: boolean
}) {
  return (
    <div
      style={{
        maxHeight: expanded ? 260 : 0,
        overflow: 'hidden',
        opacity: expanded ? 1 : 0,
        transition: 'max-height 0.45s cubic-bezier(.16,1,.3,1), opacity 0.3s ease',
        // for above cards expanded content sits above header, needs bottom padding nudge
        ...(isAbove ? { paddingBottom: expanded ? 14 : 0 } : { paddingTop: expanded ? 14 : 0 }),
      }}
    >
      <div>
        <div style={{ height: 1, background: 'var(--divider)', marginBottom: 14 }} />
        <h3
          style={{
            fontSize: 14,
            fontWeight: 700,
            color: 'var(--text)',
            marginBottom: 8,
            letterSpacing: '-0.02em',
          }}
        >
          {feature.title}
        </h3>
        <p
          style={{
            fontSize: 12,
            color: 'var(--text-dim)',
            lineHeight: 1.65,
            letterSpacing: '-0.01em',
            margin: 0,
          }}
        >
          {feature.body}
        </p>
      </div>
    </div>
  )
}

function FeatureCard({
  feature,
  index,
  isAbove,
  active,
}: {
  feature: (typeof FEATURES)[number]
  index: number
  isAbove: boolean
  active: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{
        background: expanded ? 'var(--bg-card-hover)' : 'var(--bg-card)',
        border: `1px solid ${expanded ? feature.color + '60' : feature.color + '22'}`,
        borderRadius: 16,
        padding: '16px 18px',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        boxShadow: expanded
          ? `0 0 60px ${feature.color}28, var(--shadow-hover)`
          : active
            ? `0 0 40px ${feature.color}18`
            : `0 0 20px ${feature.color}08`,
        cursor: 'pointer',
        width: 268,
        transition: [
          `opacity 0.55s ${index * 0.06}s ease`,
          `transform 0.55s ${index * 0.06}s cubic-bezier(.16,1,.3,1)`,
          'box-shadow 0.3s ease',
          'border-color 0.25s ease',
        ].join(', '),
        opacity: visible ? 1 : 0,
        transform: visible
          ? 'translateY(0)'
          : isAbove
            ? 'translateY(-14px)'
            : 'translateY(14px)',
        pointerEvents: 'auto',
        display: 'flex',
        flexDirection: 'column',
        // IMPORTANT: no overflow:hidden here — let card grow freely
      }}
      onClick={() => setExpanded(!expanded)}
      onMouseEnter={(e) => {
        if (!expanded) {
          e.currentTarget.style.borderColor = feature.color + '50'
          e.currentTarget.style.boxShadow = `0 0 50px ${feature.color}20`
        }
      }}
      onMouseLeave={(e) => {
        if (!expanded) {
          e.currentTarget.style.borderColor = feature.color + '22'
          e.currentTarget.style.boxShadow = active
            ? `0 0 40px ${feature.color}18`
            : `0 0 20px ${feature.color}08`
        }
      }}
    >
      {/*
        For ABOVE cards: expanded content renders BEFORE the header in DOM order.
        The card is bottom-anchored (parent uses align-items: flex-end).
        When content grows, it pushes the card taller — growing UP into free space.
      */}
      {isAbove && <ExpandedContent feature={feature} expanded={expanded} isAbove />}

      {/* header row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 10,
            background: `${feature.color}14`,
            border: `1px solid ${feature.color}30`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 16,
            color: feature.color,
            flexShrink: 0,
          }}
        >
          {feature.icon}
        </div>
        <span
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 10,
            letterSpacing: '0.14em',
            color: feature.color,
            textTransform: 'uppercase',
            fontWeight: 700,
          }}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <span
          style={{
            marginLeft: 'auto',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 22,
            height: 22,
            borderRadius: 6,
            background: 'var(--bg-card-hover)',
            border: '1px solid var(--border)',
            fontSize: 14,
            color: 'var(--text-faint)',
            transition: 'transform 0.25s',
            transform: expanded ? 'rotate(45deg)' : 'rotate(0deg)',
          }}
        >
          +
        </span>
      </div>

      {/* one-liner */}
      <p
        style={{
          fontSize: 13,
          fontWeight: 600,
          color: 'var(--text)',
          lineHeight: 1.5,
          letterSpacing: '-0.02em',
          margin: 0,
        }}
      >
        {feature.oneLiner}
      </p>

      {/*
        For BELOW cards: expanded content renders AFTER the header.
        The card is top-anchored, so expansion goes DOWN — no clipping.
      */}
      {!isAbove && <ExpandedContent feature={feature} expanded={expanded} isAbove={false} />}
    </div>
  )
}

export function Timeline() {
  const trackRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState(0)
  const [progress, setProgress] = useState(0)
  const [activeIndex, setActiveIndex] = useState(0)
  const headerRef = useRef<HTMLDivElement>(null)
  const [headerVisible, setHeaderVisible] = useState(false)

  useEffect(() => {
    const track = trackRef.current
    const content = contentRef.current
    if (!track || !content) return

    const onScroll = () => {
      const rect = track.getBoundingClientRect()
      const scrolled = -rect.top
      const maxScroll = track.scrollHeight - window.innerHeight
      const ratio = Math.max(0, Math.min(1, scrolled / maxScroll))

      // Use the actual rendered content width minus the viewport width for translation
      const maxX = Math.max(0, content.offsetWidth - window.innerWidth)
      setOffset(ratio * maxX)
      setProgress(ratio)
      setActiveIndex(Math.min(Math.floor(ratio * FEATURES.length), FEATURES.length - 1))
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const el = headerRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setHeaderVisible(true) },
      { threshold: 0.3 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const SLOT = 320

  return (
    <div style={{ background: 'var(--bg)' }}>
      {/* section header */}
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: 'clamp(80px,10vw,120px) 40px 48px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: 24,
        }}
      >
        <div
          ref={headerRef}
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.7s cubic-bezier(.16,1,.3,1), transform 0.7s cubic-bezier(.16,1,.3,1)',
          }}
        >
          <div
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 10,
              letterSpacing: '0.2em',
              color: '#818cf8',
              textTransform: 'uppercase',
              marginBottom: 14,
            }}
          >
            Explore the features
          </div>
          <h2
            style={{
              fontSize: 'clamp(32px, 5vw, 56px)',
              fontWeight: 900,
              color: 'var(--text)',
              letterSpacing: '-0.04em',
              lineHeight: 1.05,
              margin: 0,
            }}
          >
            Everything your event needs.
            <br />
            <span
              style={{
                background: 'linear-gradient(100deg, #818cf8 0%, #e879f9 50%, #22d3ee 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Click to expand.
            </span>
          </h2>
        </div>
        <p
          style={{
            fontSize: 15,
            color: 'var(--text-faint)',
            maxWidth: 340,
            lineHeight: 1.7,
            margin: 0,
            letterSpacing: '-0.01em',
          }}
        >
          Scroll through every feature. Each card shows a one-liner — click any card to read the
          full story.
        </p>
      </div>

      {/* scroll-driven track — tall enough to drive horizontal motion */}
      <div ref={trackRef} style={{ height: `${FEATURES.length * 80}vh`, position: 'relative' }}>
        <div
          style={{
            position: 'sticky',
            top: 0,
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            // overflow-x: clip clips horizontal overflow WITHOUT creating a scroll container
            // and crucially does NOT force overflow-y to be clipped.
            // This is the key fix: above-cards can now grow upward without being cut off.
            overflowX: 'clip',
          }}
        >
          {/* top progress bar */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 2,
              background: 'var(--divider)',
              zIndex: 20,
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${progress * 100}%`,
                background: 'linear-gradient(90deg,#818cf8,#a78bfa,#e879f9,#f472b6,#fb923c,#fbbf24)',
                transition: 'width 0.04s linear',
                boxShadow: '0 0 10px rgba(129,140,248,0.6)',
              }}
            />
          </div>

          {/* feature counter */}
          <div
            style={{
              position: 'absolute',
              top: 18,
              right: 28,
              zIndex: 20,
              fontFamily: "'Space Mono', monospace",
              fontSize: 10,
              color: 'var(--text-ghost)',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
            }}
          >
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(FEATURES.length).padStart(2, '0')}
          </div>

          {/*
            Track wrapper: does NOT set overflow:hidden (would re-introduce clipping).
            We translate the content div instead of using scrollLeft so no scroll
            container is needed, removing the overflow constraint entirely.
          */}
          <div style={{ position: 'relative' }}>
            {/* content row — moved by translateX driven by page scroll */}
            <div
              ref={contentRef}
              style={{
                display: 'inline-flex',
                alignItems: 'stretch',
                paddingLeft: 'clamp(40px,8vw,120px)',
                paddingRight: 'clamp(40px,8vw,120px)',
                position: 'relative',
                transform: `translateX(-${offset}px)`,
                // no transition here — we update every scroll frame for smoothness
                willChange: 'transform',
              }}
            >
              {/* static center line */}
              <div
                style={{
                  position: 'absolute',
                  top: HALF,
                  left: 0,
                  right: 0,
                  height: 1,
                  background: 'var(--divider)',
                  pointerEvents: 'none',
                }}
              />

              {/* animated progress line */}
              <div
                style={{
                  position: 'absolute',
                  top: HALF,
                  left: 0,
                  height: 2,
                  marginTop: -0.5,
                  background: 'linear-gradient(90deg,#818cf8,#a78bfa,#e879f9,#f472b6,#fb923c,#fbbf24)',
                  width: `${progress * 100}%`,
                  transition: 'width 0.04s linear',
                  boxShadow: '0 0 16px rgba(129,140,248,0.5)',
                  borderRadius: 2,
                  pointerEvents: 'none',
                }}
              />

              {FEATURES.map((feature, i) => {
                const isAbove = i % 2 === 0
                const isActive = i === activeIndex
                const dotSize = isActive ? 18 : 12

                return (
                  <div
                    key={i}
                    style={{
                      width: SLOT,
                      flexShrink: 0,
                      position: 'relative',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    {/*
                      TOP HALF — card is here when isAbove.
                      align-items: flex-end anchors it to the BOTTOM of this slot.
                      When expanded content grows (it renders before header in DOM),
                      the card gets taller and pushes upward — into free viewport space.
                      overflow: visible ensures nothing clips it.
                    */}
                    <div
                      style={{
                        height: HALF,
                        display: 'flex',
                        alignItems: 'flex-end',
                        justifyContent: 'center',
                        paddingBottom: GAP,
                        boxSizing: 'border-box',
                        overflow: 'visible',
                      }}
                    >
                      {isAbove && (
                        <FeatureCard feature={feature} index={i} isAbove active={isActive} />
                      )}
                    </div>

                    {/* dot + connector */}
                    <div
                      style={{
                        height: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        position: 'relative',
                        zIndex: 6,
                      }}
                    >
                      {/* vertical connector line from dot to card */}
                      <div
                        style={{
                          position: 'absolute',
                          [isAbove ? 'bottom' : 'top']: 0,
                          left: '50%',
                          transform: 'translateX(-50%)',
                          width: 1,
                          height: GAP - 4,
                          background: isAbove
                            ? `linear-gradient(0deg, ${feature.color}${isActive ? '90' : '50'}, transparent)`
                            : `linear-gradient(180deg, ${feature.color}${isActive ? '90' : '50'}, transparent)`,
                          transition: 'background 0.3s',
                        }}
                      />
                      {/* dot */}
                      <div
                        style={{
                          width: dotSize,
                          height: dotSize,
                          borderRadius: '50%',
                          background: feature.color,
                          border: '3px solid var(--bg)',
                          boxShadow: `0 0 ${isActive ? 24 : 14}px ${feature.color}${isActive ? '90' : '60'}`,
                          transition: 'width 0.3s ease, height 0.3s ease, box-shadow 0.3s ease',
                          flexShrink: 0,
                        }}
                      />
                    </div>

                    {/*
                      BOTTOM HALF — card is here when !isAbove.
                      align-items: flex-start anchors it to the TOP of this slot.
                      Expanded content renders after header, grows DOWNWARD.
                      overflow: visible ensures nothing clips it.
                    */}
                    <div
                      style={{
                        height: HALF,
                        display: 'flex',
                        alignItems: 'flex-start',
                        justifyContent: 'center',
                        paddingTop: GAP,
                        boxSizing: 'border-box',
                        overflow: 'visible',
                      }}
                    >
                      {!isAbove && (
                        <FeatureCard
                          feature={feature}
                          index={i}
                          isAbove={false}
                          active={isActive}
                        />
                      )}
                    </div>
                  </div>
                )
              })}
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
              alignItems: 'center',
              gap: 10,
              zIndex: 20,
              opacity: progress < 0.05 ? 1 : 0,
              transition: 'opacity 0.4s',
              whiteSpace: 'nowrap',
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
              Scroll to explore
            </span>
            <span style={{ color: 'var(--text-ghost)', fontSize: 14 }}>→</span>
          </div>
        </div>
      </div>
    </div>
  )
}
