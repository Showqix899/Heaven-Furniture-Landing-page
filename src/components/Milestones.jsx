import { useReveal } from '../hooks/useReveal'
import { useState, useEffect } from 'react'

const milestones = [
  {
    year: '2020',
    title: 'The Beginning',
    description: 'Founded by Abul Kalam Bhuiyan with a vision to create bespoke furniture that transforms homes',
    icon: '🌱',
    achievements: ['Founded', 'Vision established', 'Team assembled']
  },
  {
    year: '2021',
    title: 'Showroom Opens',
    description: 'Opened the flagship Agrabad showroom, 2,500 sq ft experience space in Chattogram',
    icon: '🏢',
    achievements: ['2,500 sq ft', 'Physical showroom', 'Local presence']
  },
  {
    year: '2024',
    title: 'International Recognition',
    description: 'Exhibited at the International Furniture Fair, Chattogram, showcasing craftsmanship',
    icon: '🌍',
    achievements: ['International fair', 'Global exposure', 'Design showcase']
  },
  {
    year: '2025',
    title: 'Industry Recognition',
    description: 'Joined the Chamber of Commerce, establishing official business credentials',
    icon: '🏆',
    achievements: ['Chamber membership', 'Business certified', 'Trusted partner']
  },
  {
    year: '2026',
    title: 'National Success',
    description: 'Achieved nationwide BFIOA recognition for craftsmanship and reliability',
    icon: '⭐',
    achievements: ['BFIOA certified', 'Nationwide reach', 'Industry leader']
  },
]

function Milestones() {
  const headingRef = useReveal(0.3, false)
  const timelineRef = useReveal(0.2, false)
  const [expandedIndex, setExpandedIndex] = useState(null)

  return (
    <section className="overflow-hidden bg-gradient-to-b from-teal to-teal/95 px-0 py-[100px] text-ivory relative">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brass/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brass/5 rounded-full blur-3xl -z-10"></div>

      <div className="container">
        {/* Heading */}
        <div ref={headingRef} className="reveal mb-20">
          <div className="text-[0.78rem] uppercase tracking-[0.24em] text-brass-light mb-3">
            Since 2020
          </div>

          <h2 className="font-serif text-[clamp(2rem,4vw,3.1rem)] font-normal leading-tight">
            Our Journey
            <br />
            One milestone at a time
          </h2>

          <p className="mt-6 max-w-[600px] text-[1rem] leading-[1.7] text-ivory/70">
            From a vision to transform homes through crafted furniture, we've grown into a trusted name in Chattogram. Every year marks a new achievement in our commitment to excellence.
          </p>
        </div>

        {/* Timeline Section */}
        <div ref={timelineRef} className="reveal-stagger mt-[80px]">
          {/* Desktop timeline - horizontal line */}
          <div className="hidden lg:block">
            {/* Timeline line */}
            <div className="relative mb-20">
              <div className="absolute top-12 left-0 right-0 h-1 bg-gradient-to-r from-brass via-brass-light to-brass/30"></div>

              {/* Milestone cards */}
              <div className="grid grid-cols-5 gap-4">
                {milestones.map((milestone, i) => (
                  <div
                    key={milestone.year}
                    className="reveal group cursor-pointer"
                    style={{ '--i': i }}
                    onClick={() => setExpandedIndex(expandedIndex === i ? null : i)}
                  >
                    {/* Timeline dot */}
                    <div className="relative mb-6 flex justify-center">
                      <div className="absolute top-0 h-8 w-8 rounded-full border-2 border-brass bg-teal z-10 flex items-center justify-center text-base group-hover:scale-125 group-hover:border-brass-light transition-transform duration-300">
                        {milestone.icon}
                      </div>
                    </div>

                    {/* Card */}
                    <div className="bg-brass/10 border border-brass/30 rounded-lg p-4 transition-all duration-300 group-hover:bg-brass/20 group-hover:border-brass group-hover:shadow-[0_10px_30px_rgba(189,154,93,0.2)]">
                      {/* Year */}
                      <div className="font-serif text-[1.4rem] italic text-brass-light mb-2">
                        {milestone.year}
                      </div>

                      {/* Title */}
                      <h3 className="font-medium text-sm mb-2 text-ivory group-hover:text-brass-light transition-colors">
                        {milestone.title}
                      </h3>

                      {/* Description */}
                      <p className="text-[0.75rem] leading-[1.5] text-ivory/60 group-hover:text-ivory/80 transition-colors">
                        {milestone.description.substring(0, 60)}...
                      </p>

                      {/* Expandable details */}
                      {expandedIndex === i && (
                        <div className="mt-4 pt-4 border-t border-brass/20 animate-fadeIn">
                          <p className="text-[0.8rem] leading-[1.6] text-ivory/70 mb-3">
                            {milestone.description}
                          </p>
                          <div className="space-y-1">
                            {milestone.achievements.map((achievement, idx) => (
                              <div key={idx} className="flex items-center gap-2 text-[0.75rem] text-brass-light">
                                <span>✓</span>
                                <span>{achievement}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile/Tablet timeline - vertical */}
          <div className="lg:hidden">
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-brass via-brass-light to-brass/30"></div>

              {/* Timeline items */}
              <div className="space-y-8">
                {milestones.map((milestone, i) => (
                  <div
                    key={milestone.year}
                    className="reveal relative pl-16 cursor-pointer"
                    style={{ '--i': i }}
                    onClick={() => setExpandedIndex(expandedIndex === i ? null : i)}
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-0 top-1 h-9 w-9 rounded-full border-2 border-brass bg-teal flex items-center justify-center text-xl hover:scale-110 transition-transform duration-300">
                      {milestone.icon}
                    </div>

                    {/* Card */}
                    <div className="bg-brass/10 border border-brass/30 rounded-lg p-4 sm:p-6 transition-all duration-300 hover:bg-brass/20 hover:border-brass hover:shadow-[0_10px_30px_rgba(189,154,93,0.2)]">
                      {/* Year and title row */}
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="font-serif text-[1.3rem] italic text-brass-light">
                            {milestone.year}
                          </div>
                          <h3 className="font-medium text-sm text-ivory mt-1">
                            {milestone.title}
                          </h3>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-[0.9rem] leading-[1.6] text-ivory/70 mb-3">
                        {milestone.description}
                      </p>

                      {/* Achievements */}
                      <div className="space-y-2">
                        {milestone.achievements.map((achievement, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-[0.85rem] text-brass-light">
                            <span className="text-lg">✓</span>
                            <span>{achievement}</span>
                          </div>
                        ))}
                      </div>

                      {/* Expand indicator */}
                      <div className="mt-3 text-[0.7rem] uppercase tracking-[0.1em] text-brass-light/60">
                        {expandedIndex === i ? '← Collapse' : '→ Click for details'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-[100px] pt-12 border-t border-brass/30 grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div className="reveal text-center" style={{ '--i': 0 }}>
            <div className="text-[0.7rem] uppercase tracking-[0.12em] text-brass-light/60 mb-2">
              Years Active
            </div>
            <div className="font-serif text-4xl text-brass-light">6+</div>
            <p className="text-[0.85rem] text-ivory/60 mt-1">Continuous innovation</p>
          </div>
          <div className="reveal text-center" style={{ '--i': 1 }}>
            <div className="text-[0.7rem] uppercase tracking-[0.12em] text-brass-light/60 mb-2">
              Milestones Achieved
            </div>
            <div className="font-serif text-4xl text-brass-light">5</div>
            <p className="text-[0.85rem] text-ivory/60 mt-1">Major achievements</p>
          </div>
          <div className="reveal text-center" style={{ '--i': 2 }}>
            <div className="text-[0.7rem] uppercase tracking-[0.12em] text-brass-light/60 mb-2">
              Recognition Level
            </div>
            <div className="font-serif text-4xl text-brass-light">⭐⭐⭐⭐⭐</div>
            <p className="text-[0.85rem] text-ivory/60 mt-1">Industry leading</p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </section>
  )
}

export default Milestones