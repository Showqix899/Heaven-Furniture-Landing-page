
// function Hero() {
//   return (
//     <section className="relative flex min-h-screen w-full max-w-full items-center overflow-hidden bg-teal text-ivory">

//       {/* Background image */}
//       <div className="absolute inset-0 overflow-hidden">
//         <img
//           src="/images/sofa-1.avif"
//           alt="Custom furniture crafted by Heaven Furniture Mart"
//           className="block h-full w-full object-cover object-[65%_center] scale-[1.02]"
//         />
//       </div>

//       {/* Dark overlay */}
//       <div className="absolute inset-0 bg-gray/65" />

//       {/* Text readability gradient */}
//       <div className="absolute inset-0 bg-gradient-to-r from-teal/95 via-teal/65 via-55% to-teal/10" />

//       {/* Bottom gradient */}
//       <div className="absolute inset-0 bg-gradient-to-t from-teal/55 via-transparent to-teal/10" />

//       {/* Content */}
//       <div className="relative z-10 w-full max-w-full px-[6vw] py-24 sm:py-28">

//         {/* Eyebrow */}
//         <div className="mb-6 flex max-w-full items-start gap-3 text-[0.68rem] uppercase leading-[1.5] tracking-[0.2em] text-brass-light sm:items-center sm:gap-3.5 sm:text-[0.78rem] sm:tracking-[0.28em]">
//           <span className="h-px w-[34px] shrink-0 bg-brass" />

//           <span className="min-w-0">
//             Bespoke Furniture & Interior Styling · Chattogram
//           </span>
//         </div>

//         {/* Heading */}
//         <h1 className="font-serif text-[clamp(2.8rem,7vw,5.4rem)] font-normal leading-[1.02] tracking-[-0.015em] sm:text-[clamp(3.4rem,6.4vw,5.4rem)]">
//             Furniture
//           <br />
//           <em className="text-brass-light">
//             Crafted Around You
//           </em>
//         </h1>

//         {/* Description */}
//         <p className="mt-7 max-w-[480px] text-[0.95rem] font-light leading-[1.7] text-ivory/80 sm:text-[1.05rem]">
//           From raw timber to a piece that fits your room, your taste,
//           and your life — every sofa, bed, and dining set at Heaven
//           is designed with you, then built by hand.
//         </p>

//         {/* Buttons */}
//         <div className="mt-10 flex flex-col items-start gap-5 sm:mt-11 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">

//           <a
//             href="tel:+8801960481983"
//             className="inline-flex items-center gap-2.5 rounded-[2px] bg-brass px-[30px] py-4 text-[0.86rem] font-semibold tracking-[0.04em] text-teal transition duration-300 hover:-translate-y-0.5 hover:bg-brass-light"
//           >
//             Book a Free Consultation
//           </a>

//           <a
//             href="#why"
//             className="border-b border-brass/30 pb-1 text-[0.86rem] tracking-[0.05em] text-ivory-2 transition duration-300 hover:border-brass hover:text-brass-light"
//           >
//             Why homeowners choose Heaven
//           </a>

//         </div>
//       </div>

//       {/* Scroll cue */}
//       <div className="absolute bottom-6 left-[6vw] z-10 flex items-center gap-2.5 text-[0.65rem] uppercase tracking-[0.16em] text-ivory/55 sm:bottom-8 sm:text-[0.72rem] sm:tracking-[0.18em]">
//         <div className="h-[34px] w-px bg-gradient-to-b from-brass to-transparent" />
//         <span>Scroll</span>
//       </div>

//     </section>
//   );
// }

// export default Hero;


function Hero() {
  // Leaf instances — varied size, drift, rotation, and timing for a natural fall
  const leaves = [
    { left: "6%", size: 22, duration: 13, delay: 0, drift: 60, rotate: 340, opacity: 0.55 },
    { left: "14%", size: 16, duration: 10, delay: 2.5, drift: -40, rotate: 260, opacity: 0.4 },
    { left: "23%", size: 26, duration: 15, delay: 5, drift: 80, rotate: 400, opacity: 0.5 },
    { left: "34%", size: 18, duration: 11, delay: 1.2, drift: -60, rotate: 300, opacity: 0.45 },
    { left: "45%", size: 20, duration: 14, delay: 7, drift: 50, rotate: 320, opacity: 0.35 },
    { left: "58%", size: 24, duration: 12, delay: 3.5, drift: -70, rotate: 380, opacity: 0.5 },
    { left: "68%", size: 16, duration: 9, delay: 6, drift: 40, rotate: 280, opacity: 0.4 },
    { left: "77%", size: 22, duration: 13.5, delay: 0.8, drift: -50, rotate: 360, opacity: 0.5 },
    { left: "86%", size: 18, duration: 11.5, delay: 4.5, drift: 65, rotate: 300, opacity: 0.4 },
    { left: "94%", size: 20, duration: 10.5, delay: 2, drift: -45, rotate: 340, opacity: 0.45 },
  ];

  return (
    <section className="relative flex min-h-screen w-full max-w-full items-center overflow-hidden bg-teal text-ivory" id="hero">

      {/* Background image */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/images/hero.jpg"
          alt="Custom furniture crafted by Heaven Furniture Mart"
          className="block h-full w-full object-cover object-[65%_center] scale-[1.02]"
        />
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gray/65" />

      {/* Text readability gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-teal/95 via-teal/65 via-55% to-teal/10" />

      {/* Bottom gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-teal/55 via-transparent to-teal/10" />

      {/* Falling leaves */}
      <div className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
        {leaves.map((leaf, i) => (
          <span
            key={i}
            className="leaf-fall absolute top-[-8%]"
            style={{
              left: leaf.left,
              width: leaf.size,
              height: leaf.size,
              opacity: leaf.opacity,
              animationDuration: `${leaf.duration}s`,
              animationDelay: `${leaf.delay}s`,
              "--drift": `${leaf.drift}px`,
              "--rotate": `${leaf.rotate}deg`,
            }}
          >
            <svg viewBox="0 0 64 64" className="h-full w-full">
              <path
                d="M32 4C20 14 10 26 10 38c0 10 8 18 18 20 2-8 3-16 4-24 1 8 2 16 4 24 10-2 18-10 18-20C54 26 44 14 32 4Z"
                fill="currentColor"
                className="text-brass-light"
              />
              <path
                d="M32 8v46"
                stroke="currentColor"
                strokeWidth="1"
                className="text-brass"
                opacity="0.5"
              />
            </svg>
          </span>
        ))}
      </div>

      <style>{`
        @keyframes leafFall {
          0% {
            transform: translate(0, 0) rotate(0deg);
          }
          100% {
            transform: translate(var(--drift), 120vh) rotate(var(--rotate));
          }
        }
        .leaf-fall {
          animation-name: leafFall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
      `}</style>

      {/* Content */}
      <div className="relative z-10 w-full max-w-full px-[6vw] py-24 sm:py-28">

        {/* Eyebrow */}
        <div className="mb-6 flex max-w-full items-start gap-3 text-[0.68rem] uppercase leading-[1.5] tracking-[0.2em] text-brass-light sm:items-center sm:gap-3.5 sm:text-[0.78rem] sm:tracking-[0.28em]">
          <span className="h-px w-[34px] shrink-0 bg-brass" />

          <span className="min-w-0">
            Bespoke Furniture & Interior Styling · Chattogram
          </span>
        </div>

        {/* Heading */}
        <h1 className="font-serif text-[clamp(2.8rem,7vw,5.4rem)] font-normal leading-[1.02] tracking-[-0.015em] sm:text-[clamp(3.4rem,6.4vw,5.4rem)]">
          Furniture
          <br />
          <em className="text-brass-light">
            Crafted Around You
          </em>
        </h1>

        {/* Description */}
        <p className="mt-7 max-w-[480px] text-[0.95rem] font-light leading-[1.7] text-ivory/80 sm:text-[1.05rem]">
          From raw timber to a piece that fits your room, your taste,
          and your life — every sofa, bed, and dining set at Heaven
          is designed with you, then built by hand.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col items-start gap-5 sm:mt-11 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">

          <a
            href="https://wa.me/8801960481983"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-[2px] bg-brass px-[30px] py-4 text-[0.86rem] font-semibold tracking-[0.04em] text-teal transition duration-300 hover:-translate-y-0.5 hover:bg-brass-light"
          >
            Book a Free Consultation
          </a>

          <a
            href="#why"
            className="border-b border-brass/30 pb-1 text-[0.86rem] tracking-[0.05em] text-ivory-2 transition duration-300 hover:border-brass hover:text-brass-light"
          >
            Why Custormers choose Heaven Mart
          </a>

        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-[6vw] z-10 flex items-center gap-2.5 text-[0.65rem] uppercase tracking-[0.16em] text-ivory/55 sm:bottom-8 sm:text-[0.72rem] sm:tracking-[0.18em]">
        <div className="h-[34px] w-px bg-gradient-to-b from-brass to-transparent" />
        <span>Scroll</span>
      </div>

    </section>
  );
}

export default Hero;