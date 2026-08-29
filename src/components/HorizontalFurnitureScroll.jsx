import { useEffect, useRef, useState } from 'react'
import Icon from './Icons'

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

function HorizontalFurnitureScroll() {
  const containerRef = useRef(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [currentIndex, setCurrentIndex] = useState(0)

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
    <section className="bg-ivory py-[100px] overflow-hidden">
      <div className="container mb-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <div className="text-[0.78rem] uppercase tracking-[0.24em] text-wood-2 mb-2">
              Scroll to Explore
            </div>
            <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-normal text-brown">
              Our Collections
              <br />
              Hand-Crafted Pieces
            </h2>
          </div>

          {/* Navigation buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => scroll('left')}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brass/30 text-wood-2 transition hover:bg-brass/10 hover:border-brass"
              aria-label="Scroll left"
            >
              ←
            </button>
            <button
              onClick={() => scroll('right')}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brass/30 text-wood-2 transition hover:bg-brass/10 hover:border-brass"
              aria-label="Scroll right"
            >
              →
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="flex items-center gap-4">
          <div className="flex-1 h-1 bg-brass/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brass to-brass-light transition-all duration-300"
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
          >
            <div className={`group bg-gradient-to-br ${item.color} rounded-lg p-8 border border-brass/10 transition-all duration-500 hover:border-brass/30 hover:shadow-[0_20px_40px_rgba(189,154,93,0.15)]`}>
              
              {/* Icon and title row */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="text-[0.72rem] uppercase tracking-[0.16em] text-wood-2 mb-2">
                    {item.category}
                  </div>
                  <h3 className="font-serif text-[1.6rem] font-normal text-brown leading-tight">
                    {item.title}
                  </h3>
                </div>

                <div className="w-16 h-16 flex items-center justify-center rounded-lg bg-white/50 text-wood-2 group-hover:bg-brass/10 transition-colors">
                  <Icon type={item.icon} className="w-8 h-8" />
                </div>
              </div>

              {/* Measurements */}
              <div className="mb-6 p-4 bg-white/30 rounded-lg border border-brass/20">
                <div className="text-[0.7rem] uppercase tracking-[0.12em] text-wood-2/60 mb-1">
                  Dimensions
                </div>
                <div className="font-serif text-[1.2rem] font-normal text-brass">
                  {item.measurements}
                </div>
              </div>

              {/* Description */}
              <p className="text-[0.95rem] leading-[1.6] text-brown/80 mb-6">
                {item.description}
              </p>

              {/* CTA */}
              <a
                href="#"
                className="inline-flex items-center gap-2 text-[0.85rem] font-medium uppercase tracking-[0.1em] text-brass transition-colors hover:text-brass-light"
              >
                Customize This Piece
                <span className="text-lg">→</span>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="mt-8 flex justify-center">
        <div className="text-[0.75rem] uppercase tracking-[0.12em] text-wood-2/50">
          Scroll horizontally to see more pieces
        </div>
      </div>
    </section>
  )
}

export default HorizontalFurnitureScroll
