import { useEffect, useState } from "react";
import AccordionGallery from "./ui/AccordionGallery";
import DepthCarousel from "./ui/DepthCarousel";

/**
 * Breakpoint switch: md and up -> AccordionGallery, below md -> DepthCarousel.
 *
 * Uses matchMedia (not just resize) so it tracks the same breakpoint
 * Tailwind's `md:` uses (768px) without a magic-number mismatch, and
 * updates live on resize/orientation change.
 *
 * `mounted` guards against an SSR/hydration flash: on first paint we
 * render nothing so the server and client markup match, then swap in
 * the right gallery once we know the real viewport. If this component
 * only ever runs client-side (plain CRA/Vite, no SSR), you can drop
 * the `mounted` check and just return based on `isDesktop` directly.
 */
function useIsDesktop(breakpoint = 768) {
  const [isDesktop, setIsDesktop] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(`(min-width: ${breakpoint}px)`);
    const update = () => setIsDesktop(mql.matches);

    update();
    setMounted(true);

    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [breakpoint]);

  return { isDesktop, mounted };
}

const items = [
  { image: "/images/product_1.jpg", label: "Premium Mahogany Wood White Sofa Set" },
  { image: "/images/product_2.jpg", label: "Handcrafted Teak Wood Dining Table" },
  { image: "/images/product_3.jpg", label: "Luxury Segun Wood Sofa Set With Premium Cotton Cushion" },
  { image: "/images/product_4.jpg", label: "Strong Steel Swing Chair with Cloud-Soft Cushions" },
  { image: "/images/product_5.jpg", label: "Classic Shegun Wood King Sized Bed" },
];

// bg-[#151110]
export default function ProductSpiralSection() {
  const { isDesktop, mounted } = useIsDesktop();

  return (
    <section className="relative w-full overflow-hidden bg-ivory  my-5">
      {/* subtle ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, rgba(184,137,79,0.16) 0%, rgba(21,17,16,0) 70%)",
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brass/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brass/40 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 flex flex-col items-center justify-center gap-5 text-center">
        <p className="font-sans text-[11px] sm:text-xs tracking-[0.32em] uppercase text-brass-light/80 flex items-center gap-3">
          <span className="w-8 h-px bg-brass-light  inline-block" />
          <p className="text-black">Our Collection</p>
          <span className="w-8 h-px bg-brass inline-block" />
        </p>

        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-brass-light">
          Some of Our Products
        </h1>

        <p className="font-sans text-sm sm:text-base leading-relaxed text-black max-w-xl">
          A handpicked selection of pieces from our showroom — crafted for comfort,
          built to last, and made to feel at home in yours.
        </p>

        <div className="w-full mt-8 min-h-[460px]">
          {!mounted ? null : isDesktop ? (
            <AccordionGallery
              items={items}
              defaultIndex={2}
              expandRatio={0.52}
              trigger="hover"
              accentColor="#ffffff"
              overlayColor="#060010"
              textColor="#ffffff"
              grayscale
              showLabels
              duration={0.6}
              ease="power3.out"
              parallax={0.5}
              tilt={8}
              stagger={0.06}
              height={460}
              gap={10}
              radius={16}
              orientation="horizontal"
            />
          ) : (
            /**
             * DepthCarousel prop names are assumed to follow the same
             * ReactBits-style API — swap these to match whatever props
             * your actual DepthCarousel component exposes.
             */
            <DepthCarousel
              items={items}
              accentColor="#ffffff"
              overlayColor="#060010"
              textColor="#ffffff"
              grayscale
              showLabels
              duration={0.6}
              ease="power3.out"
              autoplay
              interval={3500}
              height={420}
              radius={16}
            />
          )}
        </div>

        <a
          href="#products"
          className="group mt-6 inline-flex items-center gap-2 font-sans text-xs sm:text-sm tracking-[0.14em] uppercase text-brass border-b border-brass-light/30 pb-1 transition-colors duration-300 hover:text-brass/100 hover:border-brass-light/100"
        >
          Explore the full collection
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </a>
      </div>
    </section>
  );
}