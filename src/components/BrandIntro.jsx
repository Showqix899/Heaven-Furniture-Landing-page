import { useReveal } from '../hooks/useReveal'

function BrandIntro() {
  const ruleRef = useReveal()
  const titleRef = useReveal()
  const locationRef = useReveal()

  return (
    <section className="bg-ivory px-0 py-[130px] text-center">
      <div className="container">

        {/* Decorative line */}
        <div ref={ruleRef} className="reveal mx-auto mb-10 h-[60px] w-px bg-gradient-to-b from-brass to-transparent" />

        {/* Main statement */}
        <h2 ref={titleRef} className="reveal mx-auto max-w-[760px] font-serif text-[clamp(1.7rem,3.4vw,2.7rem)] font-normal leading-[1.45] text-brown">
          Heaven Furniture Mart designs and hand-builds{' '}
          <em className="text-wood-2">
            bespoke furniture
          </em>{' '}
          and interiors for homes across Chattogram — nothing pulled
          off a shelf, everything drawn around the room it's going into.
        </h2>

        {/* Location */}
        <div ref={locationRef} className="reveal mt-[26px] text-[0.8rem] uppercase tracking-[0.16em] text-wood-2">
          Agrabad Access Road, Chattogram · Est. 2020
        </div>

      </div>
    </section>
  )
}

export default BrandIntro