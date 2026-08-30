import { useState, useEffect, useRef } from 'react'
import { useReveal } from '../hooks/useReveal'

const STEP_DURATION = 3000 // ms — how long each step is shown before auto-advancing

function FurnitureMakingAnimation() {
  const [activeStep, setActiveStep] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const containerRef = useReveal(0.3, false)
  const observerTargetRef = useRef(null)

  const steps = [
    {
      title: 'Wood Selection',
      description: 'Premium hardwood carefully chosen for durability and aesthetics',
      duration: '2-3 days',
      details: ['Oak, Walnut, or Teak available', 'Moisture testing', 'Quality inspection'],
      icon: 'wood',
    },
    {
      title: 'Frame Construction',
      description: 'Expert carpentry to build a solid, long-lasting frame',
      duration: '3-4 days',
      details: ['Joint mortise & tenon', 'Cross-bracing reinforcement', 'Frame testing'],
      icon: 'saw',
    },
    {
      title: 'Cushion Crafting',
      description: 'Premium foam and materials cut and layered for comfort',
      duration: '2-3 days',
      details: ['High-density foam cores', 'Memory foam topping', 'Fiber wrapping'],
      icon: 'cushion',
    },
    {
      title: 'Upholstery',
      description: 'Fine fabrics hand-stitched with meticulous attention to detail',
      duration: '3-4 days',
      details: ['Pattern alignment', 'Hand-stitched seams', 'Corner welting'],
      icon: 'needle',
    },
    {
      title: 'Finishing',
      description: 'Final touches and quality inspection before delivery',
      duration: '1-2 days',
      details: ['Fabric protection', 'Hardware installation', 'Final QC check'],
      icon: 'sparkle',
    },
  ]

  // Trigger when the section crosses the vertical middle of the viewport —
  // both entering from below and leaving upward re-evaluate correctly.
  useEffect(() => {
    const element = observerTargetRef.current
    if (!element) return

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      {
        threshold: 0,
        rootMargin: '-45% 0px -45% 0px', // shrinks viewport to a thin band at its center
      }
    )

    visibilityObserver.observe(element)
    return () => visibilityObserver.disconnect()
  }, [])

  // Auto-advance while centered and not paused (hover, or a manual
  // prev/next click). Re-runs on every activeStep change, which
  // naturally resets the countdown — keeping the progress bar in sync.
  useEffect(() => {
    if (!isVisible || isPaused) return

    const timer = setTimeout(() => {
      setActiveStep((prev) => (prev + 1) % steps.length)
    }, STEP_DURATION)

    return () => clearTimeout(timer)
  }, [isVisible, isPaused, activeStep, steps.length])

  const goToStep = (idx) => setActiveStep(idx)
  const goPrev = () => setActiveStep((prev) => (prev - 1 + steps.length) % steps.length)
  const goNext = () => setActiveStep((prev) => (prev + 1) % steps.length)

  const current = steps[activeStep]

  return (
    <section
      ref={(node) => {
        containerRef.current = node
        observerTargetRef.current = node
      }}
      className="reveal bg-gradient-to-b from-ivory-2 to-white py-24 sm:py-28 lg:py-[120px]"
    >
      <div className="container">
        {/* Heading */}
        <div className="mb-12 sm:mb-14">
          <div className="text-[0.72rem] uppercase tracking-[0.24em] text-wood-2 mb-2">
            The Art of Making
          </div>
          <h2 className="font-serif text-[clamp(1.8rem,4vw,3.1rem)] font-normal leading-tight text-brown">
            Handcrafted Excellence
            <br className="hidden sm:block" />
            {' '}From Forest to Home
          </h2>
        </div>

        {/* Story-style progress — a single clickable segmented bar replaces
            the old numbered-circle timeline + separate progress bar, so
            there's one control instead of two competing for attention. */}
        <div className="mb-3 flex gap-1.5">
          {steps.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToStep(idx)}
              aria-label={`Go to step ${idx + 1}: ${steps[idx].title}`}
              className="group h-[3px] flex-1 overflow-hidden rounded-full bg-brass/15"
            >
              <div className="h-full w-full origin-left scale-x-0 bg-brass/30 transition-transform group-hover:scale-x-100" />
              {idx < activeStep && <div className="-mt-[3px] h-full w-full bg-brass" />}
              {idx === activeStep && (
                <div
                  key={`${activeStep}-fill`}
                  className="progress-fill -mt-[3px] h-full bg-brass"
                  style={{
                    animationDuration: `${STEP_DURATION}ms`,
                    animationPlayState: isVisible && !isPaused ? 'running' : 'paused',
                  }}
                />
              )}
            </button>
          ))}
        </div>

        <div className="mb-10 flex items-center justify-between text-[0.72rem] uppercase tracking-[0.1em] text-wood-2/60 sm:mb-12">
          <span>Step {activeStep + 1} / {steps.length}</span>
          <span className="hidden sm:inline">{current.title}</span>
        </div>

        {/* Spotlight content */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[auto,1fr,auto] lg:gap-10"
        >
          <div className="flex justify-center lg:justify-start">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brass/10 sm:h-24 sm:w-24">
              <span key={activeStep} className="icon-fade">
                <StepIcon type={current.icon} />
              </span>
            </div>
          </div>

          <div key={activeStep} className="step-fade min-w-0">
            <h3 className="font-serif text-[1.5rem] font-normal text-brown mb-2.5 sm:text-[1.8rem]">
              {current.title}
            </h3>
            <p className="text-[0.95rem] leading-[1.7] text-brown/65 mb-4 max-w-xl sm:text-[1rem]">
              {current.description}
            </p>
            <div className="mb-5 text-[0.8rem] font-medium tracking-[0.02em] text-brass">
              {current.duration}
            </div>

            <ul className="flex flex-col gap-2.5 border-t border-brass/15 pt-4 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
              {current.details.map((detail, idx) => (
                <li
                  key={`${activeStep}-${idx}`}
                  className="detail-fade flex items-start gap-2 text-[0.88rem] text-brown/75"
                  style={{ animationDelay: `${idx * 0.08}s` }}
                >
                  <span className="mt-[3px] h-1 w-1 shrink-0 rounded-full bg-brass" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Prev / Next — manual control, lets people skip ahead instead
              of waiting out STEP_DURATION on every step */}
          <div className="flex items-center justify-center gap-3 lg:flex-col lg:justify-start lg:pt-1">
            <button
              onClick={goPrev}
              aria-label="Previous step"
              className="nav-btn flex h-10 w-10 items-center justify-center rounded-full border border-brass/25 text-brown/70 transition-all duration-200 hover:border-brass hover:text-brass"
            >
              <ArrowIcon direction="left" />
            </button>
            <button
              onClick={goNext}
              aria-label="Next step"
              className="nav-btn flex h-10 w-10 items-center justify-center rounded-full border border-brass/25 text-brown/70 transition-all duration-200 hover:border-brass hover:text-brass"
            >
              <ArrowIcon direction="right" />
            </button>
          </div>
        </div>

        {/* Total time */}
        <div className="mt-16 border-t border-brass/15 pt-10 sm:mt-20 sm:pt-12">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
            <div>
              <div className="text-[0.72rem] uppercase tracking-[0.12em] text-wood-2 mb-1.5">
                Total Process
              </div>
              <div className="font-serif text-2xl text-brass sm:text-3xl">11-17 Days</div>
              <p className="text-[0.82rem] text-brown/55 mt-1">
                From selection to your home
              </p>
            </div>
            <div>
              <div className="text-[0.72rem] uppercase tracking-[0.12em] text-wood-2 mb-1.5">
                Quality Steps
              </div>
              <div className="font-serif text-2xl text-brass sm:text-3xl">5 Major</div>
              <p className="text-[0.82rem] text-brown/55 mt-1">
                Each with multiple checkpoints
              </p>
            </div>
            <div>
              <div className="text-[0.72rem] uppercase tracking-[0.12em] text-wood-2 mb-1.5">
                Craftsmanship
              </div>
              <div className="font-serif text-2xl text-brass sm:text-3xl">100%</div>
              <p className="text-[0.82rem] text-brown/55 mt-1">
                Handmade with precision
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes progressFill {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        .progress-fill {
          transform-origin: left;
          animation-name: progressFill;
          animation-timing-function: linear;
          animation-fill-mode: forwards;
        }

        @keyframes stepFadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .step-fade {
          animation: stepFadeIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @keyframes iconFadeIn {
          from { opacity: 0; transform: scale(0.92); }
          to { opacity: 1; transform: scale(1); }
        }
        .icon-fade {
          display: inline-flex;
          animation: iconFadeIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @keyframes detailFadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .detail-fade {
          animation: detailFadeIn 0.4s ease-out both;
        }

        .nav-btn:active {
          transform: scale(0.94);
        }
      `}</style>
    </section>
  )
}

function ArrowIcon({ direction = 'right' }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ transform: direction === 'left' ? 'rotate(180deg)' : undefined }}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

// Minimal line-art icons in the brass/brown palette — no emoji
function StepIcon({ type }) {
  const common = {
    width: 36,
    height: 36,
    viewBox: '0 0 40 40',
    fill: 'none',
    stroke: '#8A5D3A',
    strokeWidth: 1.5,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  }

  switch (type) {
    case 'wood':
      return (
        <svg {...common}>
          <ellipse cx="20" cy="12" rx="13" ry="5" />
          <path d="M7 12v16c0 2.8 5.8 5 13 5s13-2.2 13-5V12" />
          <path d="M7 20c0 2.8 5.8 5 13 5s13-2.2 13-5" opacity="0.6" />
        </svg>
      )
    case 'saw':
      return (
        <svg {...common}>
          <path d="M6 30L28 8" />
          <path d="M24 4l6 6-4 4-6-6z" />
          <path d="M6 30l4 4M10 26l4 4M14 22l4 4" opacity="0.6" />
        </svg>
      )
    case 'cushion':
      return (
        <svg {...common}>
          <rect x="7" y="10" width="26" height="20" rx="6" />
          <path d="M13 16c1.5 2 1.5 6 0 8M20 14c1.5 3 1.5 9 0 12M27 16c1.5 2 1.5 6 0 8" opacity="0.7" />
        </svg>
      )
    case 'needle':
      return (
        <svg {...common}>
          <path d="M9 31L29 11" />
          <circle cx="31" cy="9" r="2.5" />
          <path d="M9 31c-1.5-3.5-1-6 2-9M14 26c1.5 1.5 1.5 4 0 6" strokeDasharray="1 4" opacity="0.7" />
        </svg>
      )
    case 'sparkle':
      return (
        <svg {...common}>
          <path d="M20 6l2.6 8.4L31 17l-8.4 2.6L20 28l-2.6-8.4L9 17l8.4-2.6z" />
          <path d="M31 28l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" opacity="0.7" />
        </svg>
      )
    default:
      return null
  }
}

export default FurnitureMakingAnimation