import { useReveal } from '../hooks/useReveal'

function Testimonial() {
  const monogramRef = useReveal()
  const quoteRef = useReveal()
  const nameRef = useReveal()

  return (
    <section className="relative bg-gradient-to-b from-ivory to-ivory-2 py-[150px]">
      <div className="container">

        <div className="mx-auto max-w-[820px] text-center">

          {/* Monogram */}
          <div ref={monogramRef} className="reveal mx-auto mb-10 flex h-[76px] w-[76px] items-center justify-center rounded-full border border-brass font-serif text-[1.2rem] italic text-wood-2">
            AKB
          </div>

          {/* Quote */}
          <blockquote ref={quoteRef} className="reveal font-serif text-[clamp(1.4rem,2.6vw,2.15rem)] font-normal italic leading-[1.55] text-brown">
            "Furniture is more than just function; it is a reflection
            of lifestyle, taste, and comfort. Every piece we create is
            designed to bring lasting elegance into the homes of our
            clients."
          </blockquote>

          {/* Attribution */}
          <div ref={nameRef} className="reveal mt-8 text-[0.82rem] uppercase tracking-[0.08em] text-wood-2">
            Abul Kalam Bhuiyan — Managing Director, Heaven Furniture Mart
          </div>

        </div>

      </div>
    </section>
  )
}

export default Testimonial