import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Wraps any section in a scroll-triggered fade/slide-in — no changes
 * needed inside the wrapped component itself.
 *
 * <Reveal><WhyChoose /></Reveal>
 * <Reveal blur={12}><Categories /></Reveal>
 * <Reveal once={false} fadeOnLeave><Milestones /></Reveal>
 *
 * Props:
 *  - y            vertical offset it animates in from (px). Set 0 to disable the slide.
 *  - blur         px of blur it animates in from (e.g. 10). 0 = no blur effect (default).
 *  - duration     animation length (s)
 *  - delay        extra delay before it plays (s)
 *  - start        ScrollTrigger start position, e.g. 'top 80%' or 'center center'
 *  - once         true = plays once and stays; false = replays each time it re-enters view
 *  - fadeOnLeave  when true (and once=false), fades/blurs back out as the section scrolls
 *                 past the top of the viewport, not just when scrolling back up above it —
 *                 gives a "fade away" effect on exit in either scroll direction
 *  - as           wrapper element tag, defaults to 'div'
 */
export function Reveal({
  children,
  y = 40,
  blur = 20,
  duration = 1,
  delay = 0.1,
  start = 'top 85%',
  once = false,
  fadeOnLeave = false,
  as: Tag = 'div',
  className = '',
}) {
  const ref = useRef(null)

  useGSAP(
    () => {
      gsap.fromTo(
        ref.current,
        blur > 0 ? { opacity: 0, y, filter: `blur(${blur}px)` } : { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration,
          delay,
          ease: 'power3.out',
          scrollTrigger: fadeOnLeave
            ? {
                trigger: ref.current,
                start,
                end: 'bottom top', // fully scrolled past the top of the viewport
                toggleActions: 'play reverse play reverse',
                scrub: false,
              }
            : {
                trigger: ref.current,
                start,
                toggleActions: once ? 'play none none none' : 'play reverse play reverse',
              },
        }
      )
    },
    { scope: ref, dependencies: [y, blur, duration, delay, start, once, fadeOnLeave] }
  )

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}

export default Reveal