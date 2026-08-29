import { useState, useEffect } from 'react'
import { useReveal } from '../hooks/useReveal'

function SofaMakingAnimation() {
  const [activeStep, setActiveStep] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const containerRef = useReveal(0.3, false)

  const steps = [
    {
      title: 'Wood Selection',
      description: 'Premium hardwood carefully chosen for durability and aesthetics',
      duration: '2-3 days',
      details: ['Oak, Walnut, or Teak available', 'Moisture testing', 'Quality inspection']
    },
    {
      title: 'Frame Construction',
      description: 'Expert carpentry to build a solid, long-lasting frame',
      duration: '3-4 days',
      details: ['Joint mortise & tenon', 'Cross-bracing reinforcement', 'Frame testing']
    },
    {
      title: 'Cushion Crafting',
      description: 'Premium foam and materials cut and layered for comfort',
      duration: '2-3 days',
      details: ['High-density foam cores', 'Memory foam topping', 'Fiber wrapping']
    },
    {
      title: 'Upholstery',
      description: 'Fine fabrics hand-stitched with meticulous attention to detail',
      duration: '3-4 days',
      details: ['Pattern alignment', 'Hand-stitched seams', 'Corner welting']
    },
    {
      title: 'Finishing',
      description: 'Final touches and quality inspection before delivery',
      duration: '1-2 days',
      details: ['Fabric protection', 'Hardware installation', 'Final QC check']
    },
  ]

  // Detect visibility and auto-cycle while visible
  useEffect(() => {
    const element = containerRef.current
    if (!element) return

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.3 }
    )

    visibilityObserver.observe(element)
    return () => visibilityObserver.disconnect()
  }, [])

  // Auto-cycle only when section is visible
  useEffect(() => {
    if (!isVisible) return

    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length)
    }, 6000)

    return () => clearInterval(timer)
  }, [isVisible, steps.length])

  return (
    <section ref={containerRef} className="reveal bg-gradient-to-b from-ivory-2 to-white py-[120px]">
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
              <svg
                viewBox="0 0 400 400"
                className="w-full h-full"
              >
                {/* Background circle */}
                <circle
                  cx="200"
                  cy="200"
                  r="180"
                  fill="none"
                  stroke="url(#circleGradient)"
                  strokeWidth="1"
                  opacity="0.3"
                />

                {/* Progress ring */}
                <circle
                  cx="200"
                  cy="200"
                  r="180"
                  fill="none"
                  stroke="url(#progressGradient)"
                  strokeWidth="3"
                  strokeDasharray="1130"
                  strokeDashoffset={`${1130 - (activeStep + 1) * 226}`}
                  className="transition-all duration-1000"
                  strokeLinecap="round"
                />

                {/* Step number */}
                <text
                  x="200"
                  y="170"
                  textAnchor="middle"
                  className="font-serif text-6xl fill-brass"
                  opacity="0.3"
                >
                  {String(activeStep + 1).padStart(2, '0')}
                </text>

                {/* Step indicator */}
                <text
                  x="200"
                  y="220"
                  textAnchor="middle"
                  className="font-serif text-2xl fill-brown font-normal"
                >
                  {steps[activeStep].title}
                </text>

                {/* Duration */}
                <text
                  x="200"
                  y="260"
                  textAnchor="middle"
                  className="text-sm fill-wood-2"
                >
                  {steps[activeStep].duration}
                </text>

                {/* Gradients */}
                <defs>
                  <linearGradient id="circleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#BD9A5D" />
                    <stop offset="100%" stopColor="#DEC48E" />
                  </linearGradient>
                  <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#BD9A5D" />
                    <stop offset="100%" stopColor="#8A5D3A" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Center icon area - visual representation */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-5xl">
                  {activeStep === 0 && '🌲'}
                  {activeStep === 1 && '🪚'}
                  {activeStep === 2 && '☁️'}
                  {activeStep === 3 && '🪡'}
                  {activeStep === 4 && '✨'}
                </div>
              </div>
            </div>
          </div>

          {/* Details and steps */}
          <div>
            <div className="mb-12">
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
                    key={idx}
                    className="flex items-start gap-3 text-[0.95rem] text-brown/80 animation-fade-in"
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
                      <span className={`w-6 h-6 flex items-center justify-center rounded-full text-[0.75rem] font-bold transition-colors ${
                        activeStep === idx ? 'bg-brass text-white' : 'bg-brass/20 text-wood-2'
                      }`}>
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
      `}</style>
    </section>
  )
}

export default SofaMakingAnimation
