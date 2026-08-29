import { useReveal } from '../hooks/useReveal'

function Footer() {
  const ctaHeadingRef = useReveal()
  const ctaDescRef = useReveal()
  const ctaButtonsRef = useReveal()
  const footerInfoRef = useReveal()

  return (
    <footer className="bg-teal text-ivory">

      {/* Final CTA */}
      <section className="bg-[radial-gradient(ellipse_80%_100%_at_50%_0%,#1E332E_0%,#131F1D_60%,#0D1513_100%)] px-0 pb-[60px] pt-[150px]">
        <div className="container text-center">

          {/* Heading */}
          <h2 ref={ctaHeadingRef} className="reveal mx-auto max-w-[780px] font-serif text-[clamp(2.2rem,5vw,4rem)] font-normal leading-[1.15]">
            Let's design{' '}
            <em className="text-brass-light">
              your
            </em>{' '}
            space,
            <br />
            starting with a conversation.
          </h2>

          {/* Description */}
          <p ref={ctaDescRef} className="reveal mx-auto mt-[26px] max-w-[480px] text-[1.05rem] font-light leading-[1.7] text-ivory/80">
            Book a free consultation at our Agrabad showroom, or reach
            out — our designers reply the same day.
          </p>

          {/* CTA buttons */}
          <div ref={ctaButtonsRef} className="reveal mt-11 flex flex-wrap items-center justify-center gap-6">

            <a
              href="tel:+8801960481983"
              className="inline-flex items-center gap-2.5 rounded-[2px] bg-brass px-[30px] py-4 text-[0.86rem] font-semibold tracking-[0.04em] text-teal transition duration-300 hover:-translate-y-0.5 hover:bg-brass-light"
            >
              Call +880 1960-481983
            </a>

            <a
              href="mailto:heavenfurnituremart@gmail.com"
              className="border-b border-brass/30 pb-1 text-[0.86rem] tracking-[0.05em] text-ivory-2 transition duration-300 hover:border-brass hover:text-brass-light"
            >
              Email Us
            </a>

          </div>

          {/* Footer information */}
          <div ref={footerInfoRef} className="reveal mt-[130px] grid grid-cols-1 gap-[30px] border-t border-brass/30 pt-[50px] text-left sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">

            {/* Brand */}
            <div>
              <span className="mb-4 block font-serif text-[1.15rem] font-medium tracking-[0.12em]">
                HEAVEN{' '}
                <span className="text-brass-light">
                  FURNITURE MART
                </span>
              </span>

              <p className="max-w-[260px] text-[0.85rem] font-light leading-[1.7] text-ivory/55">
                Designed. Crafted. Customized. A bespoke furniture &
                interior studio on Agrabad Access Road, Chattogram —
                building homes since 2020.
              </p>
            </div>

            {/* Visit */}
            <div>
              <h4 className="mb-4 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-brass-light">
                Visit
              </h4>

              <span className="mb-2.5 block text-[0.86rem] font-light text-ivory/70">
                Agrabad Access Road
              </span>

              <span className="block text-[0.86rem] font-light text-ivory/70">
                Chattogram, Bangladesh
              </span>
            </div>

            {/* Contact */}
            <div>
              <h4 className="mb-4 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-brass-light">
                Contact
              </h4>

              <a
                href="tel:+8801960481983"
                className="mb-2.5 block text-[0.86rem] font-light text-ivory/70 transition hover:text-brass-light"
              >
                +880 1960-481983
              </a>

              <a
                href="mailto:heavenfurnituremart@gmail.com"
                className="block text-[0.86rem] font-light text-ivory/70 transition hover:text-brass-light"
              >
                heavenfurnituremart@gmail.com
              </a>
            </div>

            {/* Social */}
            <div>
              <h4 className="mb-4 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-brass-light">
                Follow
              </h4>

              <a
                href="https://facebook.com/HeavenFurnitureMart"
                target="_blank"
                rel="noopener noreferrer"
                className="mb-2.5 block text-[0.86rem] font-light text-ivory/70 transition hover:text-brass-light"
              >
                Facebook
              </a>

              <a
                href="https://instagram.com/heaven_furniture_ltd"
                target="_blank"
                rel="noopener noreferrer"
                className="mb-2.5 block text-[0.86rem] font-light text-ivory/70 transition hover:text-brass-light"
              >
                Instagram
              </a>

              <a
                href="https://youtube.com/@HeavenFurnitureMart"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-[0.86rem] font-light text-ivory/70 transition hover:text-brass-light"
              >
                YouTube
              </a>
            </div>

          </div>

          {/* Bottom */}
          <div className="mt-[70px] flex flex-wrap justify-between gap-3 border-t border-brass/30 pt-[26px] text-[0.72rem] tracking-[0.04em] text-ivory/40">
            <span>
              © 2026 Heaven Furniture Mart. All rights reserved.
            </span>

            <span>
              Designed. Crafted. Customized.
            </span>
          </div>

        </div>
      </section>

    </footer>
  )
}

export default Footer