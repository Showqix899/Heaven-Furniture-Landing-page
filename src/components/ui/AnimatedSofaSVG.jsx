import { useEffect, useRef, useState } from 'react'

export function AnimatedSofaSVG() {
  const wrapperRef = useRef(null)
  const wasCentered = useRef(false)
  const [playKey, setPlayKey] = useState(0)

  // Detect when the viewport's vertical center line passes through this
  // element, and replay the draw-in animation each time it does. Using
  // getBoundingClientRect directly (rather than IntersectionObserver with a
  // percentage rootMargin) because the latter doesn't reliably re-fire on
  // scroll across browsers.
  useEffect(() => {
    let rafId = null

    const checkCenter = () => {
      const el = wrapperRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const viewportCenter = window.innerHeight / 2
      const centered = rect.top <= viewportCenter && rect.bottom >= viewportCenter

      if (centered && !wasCentered.current) {
        // Just entered the center band — restart the animation by
        // remounting the animated subtree (changing its `key`). CSS
        // animations don't restart by re-toggling a class; a fresh DOM
        // node is the reliable way.
        setPlayKey((k) => k + 1)
      }
      wasCentered.current = centered
    }

    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(() => {
        checkCenter()
        rafId = null
      })
    }

    checkCenter()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div ref={wrapperRef}>
      <svg
        viewBox="0 0 400 300"
        className="w-full h-auto max-w-2xl mx-auto overflow-visible"
        style={{ filter: 'drop-shadow(0 10px 30px rgba(189, 154, 93, 0.2))' }}
      >
        <style>{`
          @keyframes sofaDrawLine {
            from { stroke-dashoffset: var(--dash, 1000); }
            to { stroke-dashoffset: 0; }
          }
          @keyframes sofaFadeUp {
            from { opacity: 0; transform: translateY(4px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes sofaPulse {
            0%, 100% { opacity: 0.9; }
            50% { opacity: 0.35; }
          }

          .sofa-frame   { stroke-dasharray: 1000; animation: sofaDrawLine 1.6s cubic-bezier(0.65,0,0.35,1) forwards; }
          .sofa-back    { stroke-dasharray: 1000; animation: sofaDrawLine 1.6s cubic-bezier(0.65,0,0.35,1) 0.15s forwards; }
          .sofa-seat    { stroke-dasharray: 1000; animation: sofaDrawLine 1.6s cubic-bezier(0.65,0,0.35,1) 0.3s forwards; }
          .sofa-arm     { stroke-dasharray: 1000; animation: sofaDrawLine 1.6s cubic-bezier(0.65,0,0.35,1) 0.45s forwards; }
          .sofa-leg     { stroke-dasharray: 40;   animation: sofaDrawLine 0.6s ease-out 1.1s forwards; opacity: 0; animation-fill-mode: forwards; }
          .sofa-leg     { animation-name: sofaDrawLine, sofaFadeUp; }

          .measurement-line {
            stroke-dasharray: 100;
            animation: sofaDrawLine 1s ease-out 1.3s forwards;
          }
          .measurement {
            opacity: 0;
            animation: sofaFadeUp 0.6s ease-out 1.9s forwards;
          }
          .measurement-dot {
            opacity: 0;
            animation: sofaFadeUp 0.5s ease-out 2.1s forwards, sofaPulse 2.4s ease-in-out 2.6s 2;
          }
          .sofa-title {
            opacity: 0;
            animation: sofaFadeUp 0.7s ease-out 0.05s forwards;
          }
        `}</style>

        {/* Everything below is remounted on each replay via the key on this group */}
        <g key={playKey}>
          {/* Title */}
          <text
            className="sofa-title"
            x="200"
            y="30"
            textAnchor="middle"
            fontSize="18"
            fontFamily="Fraunces, serif"
            fill="#DEC48E"
            fontWeight="400"
          >
            Premium Sofa — Bespoke to Your Space
          </text>

          {/* Sofa Frame - Main structure */}
          <rect
            className="sofa-frame"
            x="50"
            y="120"
            width="300"
            height="120"
            fill="none"
            stroke="#BD9A5D"
            strokeWidth="2.5"
          />

          {/* Sofa Seat/Base */}
          <line className="sofa-seat" x1="50" y1="180" x2="350" y2="180" stroke="#BD9A5D" strokeWidth="2.5" />

          {/* Left Arm Rest */}
          <rect className="sofa-arm" x="30" y="130" width="25" height="60" fill="none" stroke="#BD9A5D" strokeWidth="2.5" />

          {/* Right Arm Rest */}
          <rect className="sofa-arm" x="345" y="130" width="25" height="60" fill="none" stroke="#BD9A5D" strokeWidth="2.5" />

          {/* Back Rest */}
          <line className="sofa-back" x1="50" y1="120" x2="350" y2="120" stroke="#BD9A5D" strokeWidth="2.5" />

          {/* Legs */}
          <circle className="sofa-leg" cx="80" cy="200" r="4" fill="none" stroke="#BD9A5D" strokeWidth="2" />
          <circle className="sofa-leg" cx="150" cy="200" r="4" fill="none" stroke="#BD9A5D" strokeWidth="2" />
          <circle className="sofa-leg" cx="250" cy="200" r="4" fill="none" stroke="#BD9A5D" strokeWidth="2" />
          <circle className="sofa-leg" cx="320" cy="200" r="4" fill="none" stroke="#BD9A5D" strokeWidth="2" />

          {/* Measurement Lines - Width */}
          <line className="measurement-line" x1="50" y1="230" x2="350" y2="230" stroke="#DEC48E" strokeWidth="1" strokeDasharray="5,5" />
          <line className="measurement-line" x1="50" y1="225" x2="50" y2="235" stroke="#DEC48E" strokeWidth="1.5" />
          <line className="measurement-line" x1="350" y1="225" x2="350" y2="235" stroke="#DEC48E" strokeWidth="1.5" />

          {/* Measurement Text - Width */}
          <text className="measurement" x="200" y="260" textAnchor="middle" fontSize="14" fontFamily="Work Sans, sans-serif" fill="#DEC48E" fontWeight="500" letterSpacing="0.05em">
            10 ft
          </text>

          {/* Measurement Lines - Depth */}
          <line className="measurement-line" x1="20" y1="120" x2="20" y2="200" stroke="#DEC48E" strokeWidth="1" strokeDasharray="5,5" />
          <line className="measurement-line" x1="15" y1="120" x2="25" y2="120" stroke="#DEC48E" strokeWidth="1.5" />
          <line className="measurement-line" x1="15" y1="200" x2="25" y2="200" stroke="#DEC48E" strokeWidth="1.5" />

          {/* Measurement Text - Depth */}
          <text className="measurement" x="-10" y="165" textAnchor="middle" fontSize="14" fontFamily="Work Sans, sans-serif" fill="#DEC48E" fontWeight="500" letterSpacing="0.05em" transform="rotate(-90)">
            3 ft
          </text>

          {/* Measurement Lines - Arm Height */}
          <line className="measurement-line" x1="370" y1="130" x2="370" y2="190" stroke="#DEC48E" strokeWidth="1" strokeDasharray="5,5" />
          <line className="measurement-line" x1="365" y1="130" x2="375" y2="130" stroke="#DEC48E" strokeWidth="1.5" />
          <line className="measurement-line" x1="365" y1="190" x2="375" y2="190" stroke="#DEC48E" strokeWidth="1.5" />

          {/* Measurement Text - Arm Height */}
          <text className="measurement" x="385" y="162" textAnchor="start" fontSize="12" fontFamily="Work Sans, sans-serif" fill="#DEC48E" fontWeight="500" letterSpacing="0.05em">
            2.5 ft
          </text>

          {/* Decorative corner marks */}
          <circle className="measurement-dot" cx="50" cy="120" r="3" fill="none" stroke="#DEC48E" strokeWidth="1.5" />
          <circle className="measurement-dot" cx="350" cy="120" r="3" fill="none" stroke="#DEC48E" strokeWidth="1.5" />
          <circle className="measurement-dot" cx="50" cy="200" r="3" fill="none" stroke="#DEC48E" strokeWidth="1.5" />
          <circle className="measurement-dot" cx="350" cy="200" r="3" fill="none" stroke="#DEC48E" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  )
}

export default AnimatedSofaSVG