import { useReveal } from '../hooks/useReveal'
import AnimatedSofaSVG from './AnimatedSofaSVG'

function SofaShowcase() {
  const headingRef = useReveal()
  const descRef = useReveal()
  const sofaRef = useReveal()

  return (
    <section className="bg-gradient-to-b from-ivory to-ivory-2 py-[120px]">
      <div className="container">

        {/* Heading */}
        <div ref={headingRef} className="reveal mb-4">
          <div className="text-[0.78rem] uppercase tracking-[0.24em] text-wood-2 mb-2">
            Design Process
          </div>
          <h2 className="font-serif text-[clamp(2rem,4vw,3.1rem)] font-normal leading-tight text-brown">
            Precision Craftsmanship
            <br />
            Every Detail Measured
          </h2>
        </div>

        {/* Description */}
        <p ref={descRef} className="reveal max-w-[600px] text-[1rem] leading-[1.7] text-brown/70 mb-16">
          Each piece is meticulously designed and engineered to fit perfectly into your space. 
          Our carpentry-themed approach ensures every dimension is accounted for, from the 
          width of your sofa to the height of your armrests.
        </p>

        {/* SVG Showcase */}
        <div ref={sofaRef} className="reveal">
          <AnimatedSofaSVG />
        </div>

        {/* Key features */}
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div className="text-center">
            <div className="mb-4 text-[2.5rem] font-serif italic text-brass-light">
              10 ft
            </div>
            <p className="text-[0.9rem] text-brown/60">
              Standard Width Range
            </p>
          </div>
          <div className="text-center">
            <div className="mb-4 text-[2.5rem] font-serif italic text-brass-light">
              3 ft
            </div>
            <p className="text-[0.9rem] text-brown/60">
              Optimal Depth
            </p>
          </div>
          <div className="text-center">
            <div className="mb-4 text-[2.5rem] font-serif italic text-brass-light">
              100%
            </div>
            <p className="text-[0.9rem] text-brown/60">
              Custom Fit Guarantee
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}

export default SofaShowcase
