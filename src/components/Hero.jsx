import { useEffect, useRef } from 'react'
import GrowingTreesSVG from './GrowingTreesSVG'
import AnimatedSofaSVG from './AnimatedSofaSVG'

function Hero() {
  const leafHostRef = useRef(null)

  useEffect(() => {
    if (!leafHostRef.current) return

    // Generate random falling leaves
    const leafCount = 12
    for (let i = 0; i < leafCount; i++) {
      const leaf = document.createElement('div')
      leaf.className = 'leaf'
      leaf.style.left = Math.random() * 100 + '%'
      leaf.style.bottom = -10 - Math.random() * 20 + 'px'
      leaf.style.animationDuration = 10 + Math.random() * 10 + 's'
      leaf.style.animationDelay = Math.random() * 10 + 's'
      leaf.style.opacity = 0.3 + Math.random() * 0.3
      leafHostRef.current.appendChild(leaf)
    }
  }, [])

  return (
    <section className="relative min-h-screen bg-teal text-ivory flex items-center overflow-hidden rounded-xl translate-x-1 overflow-x-hidden">
      
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_75%_10%,#1E332E_0%,#131F1D_55%,#0E1614_100%)]" />

      {/* Leaf container */}
      <div ref={leafHostRef} className="absolute inset-0 pointer-events-none" />

      {/* Growing Trees Animation - Right side */}
      <div className="absolute right-0 bottom-0 w-1/2 h-full opacity-40 pointer-events-none">
        <GrowingTreesSVG />
      </div>

      {/* Content */}
      <div className="relative z-10 px-[6vw] max-w-[900px] pt-20">
        
        {/* Eyebrow */}
        <div className="mb-6 flex items-center gap-3.5 text-[0.78rem] uppercase tracking-[0.28em] text-brass-light">
          <span className="h-px w-[34px] bg-brass" />
          <span>
            Bespoke Furniture & Interior Styling · Chattogram
          </span>
        </div>

        {/* Heading */}
        <h1 className="font-serif text-[clamp(2.6rem,6.4vw,5.4rem)] font-normal leading-[1.04] tracking-[-0.01em]">
          Furniture,
          <br />
          <em className="text-brass-light">
            Crafted Around You
          </em>
        </h1>

        {/* Description */}
        <p className="mt-7 max-w-[480px] text-[1.05rem] font-light leading-[1.7] text-ivory/80">
          From raw timber to a piece that fits your room, your taste,
          and your life — every sofa, bed, and dining set at Heaven
          is designed with you, then built by hand.
        </p>

        {/* Buttons */}
        <div className="mt-11 flex flex-wrap items-center gap-6">
          
          <a
            href="tel:+8801960481983"
            className="inline-flex items-center gap-2.5 rounded-[2px] bg-brass px-[30px] py-4 text-[0.86rem] font-semibold tracking-[0.04em] text-teal transition duration-300 hover:-translate-y-0.5 hover:bg-brass-light"
          >
            Book a Free Consultation
          </a>

          <a
            href="#why"
            className="border-b border-brass/30 pb-1 text-[0.86rem] tracking-[0.05em] text-ivory-2 transition duration-300 hover:border-brass hover:text-brass-light"
          >
            Why homeowners choose Heaven
          </a>

        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-[6vw] z-10 flex items-center gap-2.5 text-[0.72rem] uppercase tracking-[0.18em] text-ivory/55">
        <div className="scroll-cue-line h-[34px]" />
        <span>Scroll</span>
      </div>

    </section>
  )
}

export default Hero