import { useEffect, useRef, useState } from 'react'
import Icon from './Icons'
import { useReveal } from '../hooks/useReveal'

const furnitureItems = [
  {
    id: 1,
    title: 'Luxury Sofa',
    category: 'Living Room',
    measurements: '10 ft × 3 ft',
    description: 'Hand-crafted with premium wood frame and custom upholstery',
    icon: 'sofa',
    color: 'from-brass/20 to-brass/5',
  },
  {
    id: 2,
    title: 'Platform Bed',
    category: 'Bedroom',
    measurements: '6 ft × 6.5 ft',
    description: 'Modern minimalist design with solid wood construction',
    icon: 'bed',
    color: 'from-wood/20 to-wood/5',
  },
  {
    id: 3,
    title: 'Dining Table',
    category: 'Dining',
    measurements: '8 ft × 4 ft',
    description: 'Extendable table perfect for gatherings and celebrations',
    icon: 'dining',
    color: 'from-wood-2/20 to-wood-2/5',
  },
  {
    id: 4,
    title: 'Executive Desk',
    category: 'Office & Study',
    measurements: '5 ft × 2.5 ft',
    description: 'Premium workspace with integrated storage solutions',
    icon: 'office',
    color: 'from-brass/20 to-brass/5',
  },
  {
    id: 5,
    title: 'Custom Cabinet',
    category: 'Storage',
    measurements: '4 ft × 2 ft',
    description: 'Bespoke storage with intricate wood detailing',
    icon: 'custom',
    color: 'from-wood/20 to-wood/5',
  },
]

function HorizontalFurnitureScrollAuto() {
  const containerRef = useRef(null)
  const sectionRef = useRef(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoScrolling, setIsAutoScrolling] = useState(false)
  const scrollTimeoutRef = useRef(null)
  const headingRef = useReveal()

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleScroll = () => {
      const { scrollLeft, scrollWidth, clientWidth } = container
      const scrollableWidth = scrollWidth - clientWidth
      const progress = scrollableWidth > 0 ? (scrollLeft / scrollableWidth) * 100 : 0

      setScrollProgress(progress)

      // Update current index based on scroll position
      const itemWidth = clientWidth
      const index = Math.round(scrollLeft / itemWidth)
      setCurrentIndex(Math.min(index, furnitureItems.length - 1))
    }

    container.addEventListener('scroll', handleScroll, { passive: true })
    return () => container.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const handleWheel = (e) => {
      const container = containerRef.current
      if (!container) return

      // Check if section is fully in view before hijacking scroll
      const sectionRect = section.getBoundingClientRect()
      const isFullyVisible = sectionRect.top >= 0 && sectionRect.bottom <= window.innerHeight

      if (!isFullyVisible) return // Don't hijack if section not fully visible

      const scrollableWidth = container.scrollWidth - container.clientWidth
      const isNotAtEnd = container.scrollLeft < scrollableWidth
      const isNotAtStart = container.scrollLeft > 0

      if ((e.deltaY > 0 && isNotAtEnd) || (e.deltaY < 0 && isNotAtStart)) {
        e.preventDefault()
        setIsAutoScrolling(true)

        container.scrollBy({
          left: e.deltaY > 0 ? 50 : -50,
          behavior: 'smooth',
        })

        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current)
        }

        scrollTimeoutRef.current = setTimeout(() => {
          setIsAutoScrolling(false)
        }, 500)
      }
    }

    section.addEventListener('wheel', handleWheel, { passive: false })
    return () => {
      section.removeEventListener('wheel', handleWheel)
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current)
      }
    }
  }, [])

  const scroll = (direction) => {
    if (!containerRef.current) return
    const container = containerRef.current
    const scrollAmount = container.clientWidth * 0.8
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
  }

  return (
    <section
      ref={sectionRef}
      className="bg-gradient-to-b from-ivory to-ivory-2 py-[100px] overflow-hidden relative"
    >
      {/* Scroll instruction hint */}
      {isAutoScrolling && (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-50">
          <div className="bg-brass text-white px-6 py-3 rounded-full text-center font-medium animate-pulse">
            ↔️ Scroll with your mouse wheel
          </div>
        </div>
      )}

      <div className="container mb-8">
        <div ref={headingRef} className="reveal mb-8 flex items-end justify-between gap-4">
          <div>
            <div className="text-[0.78rem] uppercase tracking-[0.24em] text-wood-2 mb-2">
              Scroll to Explore
            </div>
            <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-normal text-brown">
              Our Premium
              <br />
              Collections
            </h2>
          </div>

          {/* Navigation buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => scroll('left')}
              className="reveal flex h-10 w-10 items-center justify-center rounded-full border border-brass/30 text-wood-2 transition hover:bg-brass/10 hover:border-brass"
              aria-label="Scroll left"
            >
              ←
            </button>
            <button
              onClick={() => scroll('right')}
              className="reveal flex h-10 w-10 items-center justify-center rounded-full border border-brass/30 text-wood-2 transition hover:bg-brass/10 hover:border-brass"
              aria-label="Scroll right"
            >
              →
            </button>
          </div>
        </div>

        {/* Progress bar with enhanced styling */}
        <div className="flex items-center gap-4">
          <div className="flex-1 relative h-1.5 bg-brass/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brass via-brass-light to-brass transition-all duration-300 shadow-[0_0_20px_rgba(189,154,93,0.4)]"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>
          <span className="text-[0.75rem] font-medium uppercase tracking-[0.1em] text-wood-2 min-w-fit">
            {currentIndex + 1} / {furnitureItems.length}
          </span>
        </div>
      </div>

      {/* Horizontal scroll container */}
      <div
        ref={containerRef}
        className="flex gap-6 px-[6vw] overflow-x-auto snap-x snap-mandatory scrollbar-hide"
        style={{ scrollBehavior: 'smooth' }}
      >
        {furnitureItems.map((item, index) => (
          <div
            key={item.id}
            className={`flex-shrink-0 w-[90vw] sm:w-[70vw] lg:w-[55vw] snap-center`}
            style={{
              animation: `slideInUp 0.8s ease-out ${index * 0.1}s both`,
            }}
          >
            <div className={`group bg-gradient-to-br ${item.color} rounded-xl p-8 border border-brass/10 transition-all duration-500 hover:border-brass/40 hover:shadow-[0_20px_50px_rgba(189,154,93,0.2)] hover:scale-[1.02]`}>
              
              {/* Icon and title row */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="text-[0.72rem] uppercase tracking-[0.16em] text-wood-2 mb-2">
                    {item.category}
                  </div>
                  <h3 className="font-serif text-[1.8rem] font-normal text-brown leading-tight">
                    {item.title}
                  </h3>
                </div>

                <div className="w-16 h-16 flex items-center justify-center rounded-lg bg-white/60 text-wood-2 group-hover:bg-brass/15 transition-all duration-500 group-hover:scale-110">
                  <Icon type={item.icon} className="w-8 h-8" />
                </div>
              </div>

              {/* Measurements box */}
              <div className="mb-6 p-4 bg-white/40 backdrop-blur-sm rounded-lg border border-brass/25 transition-all duration-300 group-hover:bg-white/60 group-hover:border-brass/40">
                <div className="text-[0.7rem] uppercase tracking-[0.12em] text-wood-2/70 mb-1 font-medium">
                  Dimensions
                </div>
                <div className="font-serif text-[1.3rem] font-normal text-brass">
                  {item.measurements}
                </div>
              </div>

              {/* Description */}
              <p className="text-[0.95rem] leading-[1.6] text-brown/80 mb-6 group-hover:text-brown/90 transition-colors">
                {item.description}
              </p>

              {/* CTA with hover effect */}
              <a
                href="#"
                className="inline-flex items-center gap-2 text-[0.85rem] font-medium uppercase tracking-[0.1em] text-brass transition-all duration-300 hover:text-brass-light hover:gap-3"
              >
                Customize This Piece
                <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom hint */}
      <div className="mt-12 flex justify-center">
        <div className="text-[0.75rem] uppercase tracking-[0.12em] text-wood-2/60 flex items-center gap-2">
          <span>↕️ Scroll vertically or use arrow buttons</span>
        </div>
      </div>

      <style>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  )
}

export default HorizontalFurnitureScrollAuto
