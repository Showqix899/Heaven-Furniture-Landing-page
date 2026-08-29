import Icon from './Icons'
import { useReveal } from '../hooks/useReveal'


const reasons = [
    {
        number: '01',
        title: 'Free Design Consultation',
        description:
            'Sit with our designers before you commit to anything — no cost, no pressure.',
        icon: 'design',
    },
    {
        number: '02',
        title: 'Fully Bespoke',
        description:
            'Every piece is built to your exact space, size, and taste — not mass-produced.',
        icon: 'custom',
    },
    {
        number: '03',
        title: 'Premium Materials',
        description:
            'Premium wood and finishes, shaped by skilled in-house craftsmanship.',
        icon: 'material',
    },
    {
        number: '04',
        title: 'A Real Showroom',
        description:
            'A large physical studio in Agrabad — walk through it before you decide.',
        icon: 'showroom',
    },
    {
        number: '05',
        title: 'Delivery & Installation',
        description:
            'Your piece arrives assembled and placed — included, not an add-on.',
        icon: 'delivery',
    },
    {
        number: '06',
        title: 'Easy Payment Options',
        description:
            'Flexible ways to pay, built around what actually works for you.',
        icon: 'payment',
    },
    {
        number: '07',
        title: 'Hundreds of Happy Homes',
        description:
            'Trusted by homeowners across Chattogram, one room at a time.',
        icon: 'homes',
    },
    {
        number: '08',
        title: 'BFIOA Recognised',
        description:
            'Nationwide recognition in 2026 for craftsmanship and reliability.',
        icon: 'recognition',
    },
]

function WhyChoose() {
    const headingRef = useReveal()
    const gridRef = useReveal()

    return (
        <section id="why" className="bg-teal py-[130px] text-ivory">
            <div className="container">

                {/* Section heading */}
                <div ref={headingRef} className="reveal mb-[70px] flex flex-wrap items-end justify-between gap-5">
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

                {/* Reasons grid */}
                <div ref={gridRef} className="reveal-stagger grid grid-cols-1 border-t border-brass/30 sm:grid-cols-2 lg:grid-cols-4">
                    {reasons.map((reason, i) => (
                        <div
                            key={reason.number}
                            className="reveal border-b border-brass/30 py-[34px] pr-6 lg:border-r lg:last:border-r-0"
                            style={{ '--i': i }}
                        >
                            <div className="font-serif text-[0.85rem] italic text-brass-light/80">
                                {reason.number}
                            </div>

                            {/* Simple decorative icon */}
                            <div className="my-[18px] text-brass-light">
                                <Icon type={reason.icon} />
                            </div>

                            <h3 className="mb-2 text-base font-medium">
                                {reason.title}
                            </h3>

                            <p className="text-[0.86rem] font-light leading-[1.6] text-ivory/60">
                                {reason.description}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default WhyChoose