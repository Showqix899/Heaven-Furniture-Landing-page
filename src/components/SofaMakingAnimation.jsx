// 

import { useState, useEffect, useRef } from 'react'
import { useReveal } from '../hooks/useReveal'

function SofaMakingAnimation() {
  const [activeStep, setActiveStep] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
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

  // Auto-cycle only while the section sits at the center of the viewport
  useEffect(() => {
    if (!isVisible) return

    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length)
    }, 6000)

    return () => clearInterval(timer)
  }, [isVisible, steps.length])

  return (
    <section
      ref={(node) => {
        containerRef.current = node
        observerTargetRef.current = node
      }}
      className="reveal bg-gradient-to-b from-ivory-2 to-white py-[120px]"
    >
      <div className="container">
        {/* Heading */}
        <div className="mb-20">
          <div className="text-[0.78rem] uppercase tracking-[0.24em] text-wood-2 mb-2">
            The Art of Making
          </div>
          <h2 className="font-serif text-[clamp(2rem,4vw,3.1rem)] font-normal leading-tight text-brown">
            Handcrafted Excellence
            <br />
            From Forest to Home
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* SVG Animation */}
          <div className="flex items-center justify-center">
            <div className="relative w-full aspect-square max-w-[400px]">
              <svg viewBox="0 0 400 400" className="w-full h-full -rotate-90">
                {/* Background circle */}
                <circle
                  cx="200"
                  cy="200"
                  r="170"
                  fill="none"
                  stroke="#BD9A5D"
                  strokeWidth="1"
                  opacity="0.15"
                />

                {/* Tick marks for each step */}
                {steps.map((_, idx) => {
                  const angle = (idx / steps.length) * 360
                  const rad = (angle * Math.PI) / 180
                  const x1 = 200 + 170 * Math.cos(rad)
                  const y1 = 200 + 170 * Math.sin(rad)
                  const x2 = 200 + 180 * Math.cos(rad)
                  const y2 = 200 + 180 * Math.sin(rad)
                  return (
                    <line
                      key={idx}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="#BD9A5D"
                      strokeWidth="2"
                      opacity={idx <= activeStep ? 0.9 : 0.25}
                    />
                  )
                })}

                {/* Progress ring */}
                <circle
                  cx="200"
                  cy="200"
                  r="170"
                  fill="none"
                  stroke="url(#progressGradient)"
                  strokeWidth="2.5"
                  strokeDasharray="1068"
                  strokeDashoffset={`${1068 - ((activeStep + 1) / steps.length) * 1068}`}
                  className="transition-all duration-[1200ms] ease-out"
                  strokeLinecap="round"
                />

                <defs>
                  <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#BD9A5D" />
                    <stop offset="100%" stopColor="#8A5D3A" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Center content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-10 text-center">
                <div
                  key={activeStep}
                  className="step-fade flex flex-col items-center gap-3"
                >
                  <StepIcon type={steps[activeStep].icon} />
                  <div className="font-serif text-[1.15rem] leading-tight text-brown">
                    {steps[activeStep].title}
                  </div>
                  <div className="text-[0.78rem] uppercase tracking-[0.14em] text-wood-2">
                    Step {activeStep + 1} of {steps.length}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Details and steps */}
          <div>
            <div key={`text-${activeStep}`} className="step-fade mb-12">
              <h3 className="font-serif text-[1.8rem] font-normal text-brown mb-4">
                {steps[activeStep].title}
              </h3>
              <p className="text-[1rem] leading-[1.7] text-brown/70 mb-6">
                {steps[activeStep].description}
              </p>
              <div className="inline-block px-4 py-2 bg-brass/10 rounded-full border border-brass/30">
                <span className="text-[0.85rem] font-medium text-brass">
                  {steps[activeStep].duration}
                </span>
              </div>
            </div>

            {/* Details list with animation */}
            <div className="mb-12">
              <div className="text-[0.85rem] uppercase tracking-[0.12em] text-wood-2 mb-6">
                In This Step:
              </div>
              <ul className="space-y-4">
                {steps[activeStep].details.map((detail, idx) => (
                  <li
                    key={`${activeStep}-${idx}`}
                    className="flex items-start gap-3 text-[0.95rem] text-brown/80"
                    style={{
                      animation: `fadeIn 0.6s ease-out ${idx * 0.15}s both`,
                    }}
                  >
                    <span className="text-brass mt-1 text-lg leading-none">→</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Step indicators */}
            <div className="space-y-3">
              <div className="text-[0.78rem] uppercase tracking-[0.12em] text-wood-2/50 mb-4">
                Process Overview
              </div>
              <div className="space-y-2">
                {steps.map((step, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveStep(idx)}
                    className={`w-full text-left px-4 py-3 rounded-lg border transition-all duration-300 ${
                      activeStep === idx
                        ? 'bg-brass/10 border-brass text-brown'
                        : 'bg-white border-brass/20 text-brown/60 hover:border-brass/40'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-6 h-6 flex items-center justify-center rounded-full text-[0.75rem] font-bold transition-colors ${
                          activeStep === idx ? 'bg-brass text-white' : 'bg-brass/20 text-wood-2'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="font-medium">{step.title}</span>
                      <span className="ml-auto text-[0.75rem] text-wood-2/50">
                        {step.duration}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Total time */}
        <div className="mt-20 pt-12 border-t border-brass/20">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div>
              <div className="text-[0.78rem] uppercase tracking-[0.12em] text-wood-2 mb-2">
                Total Process
              </div>
              <div className="font-serif text-3xl text-brass">11-17 Days</div>
              <p className="text-[0.85rem] text-brown/60 mt-1">
                From selection to your home
              </p>
            </div>
            <div>
              <div className="text-[0.78rem] uppercase tracking-[0.12em] text-wood-2 mb-2">
                Quality Steps
              </div>
              <div className="font-serif text-3xl text-brass">5 Major</div>
              <p className="text-[0.85rem] text-brown/60 mt-1">
                Each with multiple checkpoints
              </p>
            </div>
            <div>
              <div className="text-[0.78rem] uppercase tracking-[0.12em] text-wood-2 mb-2">
                Craftsmanship
              </div>
              <div className="font-serif text-3xl text-brass">100%</div>
              <p className="text-[0.85rem] text-brown/60 mt-1">
                Handmade with precision
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes stepFadeIn {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .step-fade {
          animation: stepFadeIn 0.5s ease-out both;
        }
      `}</style>
    </section>
  )
}

// Minimal line-art icons in the brass/brown palette — no emoji
function StepIcon({ type }) {
  const common = {
    width: 40,
    height: 40,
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

export default SofaMakingAnimation