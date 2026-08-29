import Icon from './Icons'
import { useReveal } from '../hooks/useReveal'
import { useState, useEffect } from 'react'

const reasons = [
  {
    number: '01',
    title: 'Free Design Consultation',
    description:
      'Sit with our designers before you commit to anything — no cost, no pressure.',
    icon: 'design',
    details: ['Video consultations available', 'Personalized recommendations', 'Mood board creation']
  },
  {
    number: '02',
    title: 'Fully Bespoke',
    description:
      'Every piece is built to your exact space, size, and taste — not mass-produced.',
    icon: 'custom',
    details: ['Custom dimensions', 'Material selection', '100+ design variations']
  },
  {
    number: '03',
    title: 'Premium Materials',
    description:
      'Premium wood and finishes, shaped by skilled in-house craftsmanship.',
    icon: 'material',
    details: ['Sustainably sourced', 'Premium upholstery', 'Eco-friendly finishes']
  },
  {
    number: '04',
    title: 'A Real Showroom',
    description:
      'A large physical studio in Agrabad — walk through it before you decide.',
    icon: 'showroom',
    details: ['2,500 sq ft experience', 'Touch & feel samples', 'Expert staff onsite']
  },
  {
    number: '05',
    title: 'Delivery & Installation',
    description:
      'Your piece arrives assembled and placed — included, not an add-on.',
    icon: 'delivery',
    details: ['White glove service', 'Assembly included', 'Protective covering']
  },
  {
    number: '06',
    title: 'Easy Payment Options',
    description:
      'Flexible ways to pay, built around what actually works for you.',
    icon: 'payment',
    details: ['50/50 payment plan', 'Full financing available', 'Monthly installments']
  },
  {
    number: '07',
    title: 'Hundreds of Happy Homes',
    description:
      'Trusted by homeowners across Chattogram, one room at a time.',
    icon: 'homes',
    details: ['5-star ratings', '500+ projects completed', 'Satisfied clients']
  },
  {
    number: '08',
    title: 'BFIOA Recognised',
    description:
      'Nationwide recognition in 2026 for craftsmanship and reliability.',
    icon: 'recognition',
    details: ['Award winning', 'Industry certified', 'Quality guaranteed']
  },
]

function WhyChoose() {
  const headingRef = useReveal()
  const gridRef = useReveal()
  const statsRef = useReveal()
  const [expandedCard, setExpandedCard] = useState(null)
  const [hoveredCard, setHoveredCard] = useState(null)

  return (
    <section id="why" className="bg-gradient-to-b from-teal to-teal/95 py-[100px] text-ivory relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brass/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brass/5 rounded-full blur-3xl -z-10"></div>

      <div className="container">
        {/* Section heading */}
        <div ref={headingRef} className="reveal mb-[100px] flex flex-wrap items-end justify-between gap-5">
          <div>
            <div className="text-[0.78rem] uppercase tracking-[0.24em] text-brass-light">
              Why Homeowners Choose Heaven
            </div>

            <h2 className="mt-3.5 font-serif text-[clamp(2rem,4vw,3.1rem)] font-normal leading-tight">
              Built around trust,
              <br />
              not a catalogue.
            </h2>
          </div>

          <div className="font-serif text-base italic text-ivory/50">
            01 — 08
          </div>
        </div>

        {/* Intro text section */}
        <div className="reveal mb-[80px] max-w-[800px]">
          <p className="text-[1.05rem] leading-[1.8] text-ivory/80 mb-6">
            We've built our reputation on delivering crafted furniture that goes beyond expectations. Every choice we make is guided by one principle: your satisfaction comes first.
          </p>
          <div className="h-px bg-gradient-to-r from-brass to-transparent opacity-40"></div>
        </div>

        {/* Reasons grid with enhanced interaction */}
        <div ref={gridRef} className="reveal-stagger grid grid-cols-1 border-t border-brass/30 sm:grid-cols-2 lg:grid-cols-4 gap-0 mb-[80px]">
          {reasons.map((reason, i) => (
            <div
              key={reason.number}
              className="reveal border-b border-brass/30 py-[34px] pr-6 lg:border-r lg:last:border-r-0 cursor-pointer transition-all duration-300 group relative"
              style={{ '--i': i }}
              onMouseEnter={() => setHoveredCard(i)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => setExpandedCard(expandedCard === i ? null : i)}
            >
              {/* Hover background */}
              <div className="absolute inset-0 bg-brass/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>

              <div className="font-serif text-[0.85rem] italic text-brass-light/80 mb-2 group-hover:text-brass-light transition-colors">
                {reason.number}
              </div>

              {/* Icon with animation */}
              <div className="my-[18px] text-brass-light transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <Icon type={reason.icon} />
              </div>

              <h3 className="mb-2 text-base font-medium group-hover:text-brass-light transition-colors">
                {reason.title}
              </h3>

              <p className="text-[0.86rem] font-light leading-[1.6] text-ivory/60 group-hover:text-ivory/75 transition-colors">
                {reason.description}
              </p>

              {/* Expandable details */}
              <div className={`mt-4 overflow-hidden transition-all duration-500 ${expandedCard === i ? 'max-h-40' : 'max-h-0'}`}>
                <div className="pt-3 border-t border-brass/20">
                  <ul className="space-y-2">
                    {reason.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-[0.8rem] text-ivory/70">
                        <span className="text-brass-light mt-1">✓</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Expand indicator */}
              <div className="mt-3 text-[0.75rem] uppercase tracking-[0.1em] text-brass-light/50 group-hover:text-brass-light transition-colors">
                {expandedCard === i ? '- Collapse' : '+ Learn more'}
              </div>

              {/* Visual accent on hover */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-brass to-brass-light opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* Divider with visual interest */}
        <div className="my-[60px] flex items-center gap-4">
          <div className="flex-1 h-px bg-brass/20"></div>
          <div className="text-brass-light/60 text-[0.75rem] uppercase tracking-[0.1em] px-4">Our Track Record</div>
          <div className="flex-1 h-px bg-brass/20"></div>
        </div>

        {/* Stats section */}
        <div ref={statsRef} className="reveal">
          <div className="text-[0.78rem] uppercase tracking-[0.24em] text-brass-light mb-12">
            By The Numbers
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard number="500+" label="Projects Completed" sublabel="Across Chattogram" />
            <StatCard number="2,500" label="Sq ft Showroom" sublabel="Experience space" />
            <StatCard number="15+" label="Years Experience" sublabel="Since establishment" />
            <StatCard number="4.9★" label="Customer Rating" sublabel="From 1000+ reviews" />
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-[80px] pt-12 border-t border-brass/30">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div>
              <h3 className="font-serif text-2xl mb-4 text-brass-light">
                Ready to Transform Your Space?
              </h3>
              <p className="text-ivory/70 leading-relaxed">
                Schedule a free consultation with our design experts. We'll help you envision your perfect piece of furniture.
              </p>
            </div>
            <div className="flex items-center justify-start lg:justify-end">
              <button className="px-8 py-4 bg-brass text-teal font-medium uppercase tracking-[0.1em] rounded-lg transition-all duration-300 hover:bg-brass-light hover:shadow-[0_20px_40px_rgba(189,154,93,0.3)] hover:scale-105">
                Book Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function StatCard({ number, label, sublabel }) {
  const cardRef = useReveal()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.5 }
    )

    if (cardRef.current) {
      observer.observe(cardRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div ref={cardRef} className="reveal bg-brass/10 border border-brass/30 rounded-lg p-6 text-center group hover:bg-brass/20 transition-all duration-500">
      <div className="text-[0.75rem] uppercase tracking-[0.12em] text-brass-light/60 mb-2">
        {sublabel}
      </div>
      <div
        className={`font-serif text-4xl font-normal text-brass-light transition-all duration-1000 ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
        }`}
      >
        {number}
      </div>
      <div className="mt-2 text-sm text-ivory/70 group-hover:text-ivory/90 transition-colors">
        {label}
      </div>
    </div>
  )
}

export default WhyChoose
