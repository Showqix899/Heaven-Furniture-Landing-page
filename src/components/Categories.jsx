import Icon from './Icons'
import { useReveal } from '../hooks/useReveal'

const categories = [
    {
        number: '01',
        title: 'Living Room',
        description: 'Sofas, coffee tables, TV units, consoles',
        icon: 'sofa',
    },
    {
        number: '02',
        title: 'Bedroom',
        description: 'Beds, wardrobes, dressing & bedside tables',
        icon: 'bed',
    },
    {
        number: '03',
        title: 'Dining',
        description: 'Dining tables, chairs, cabinets',
        icon: 'dining',
    },
    {
        number: '04',
        title: 'Office & Study',
        description: 'Executive tables, bookshelves, workstations',
        icon: 'office',
    },
    {
        number: '05',
        title: 'Bespoke',
        description: 'Built to your own space, size, and taste',
        icon: 'custom',
    },
]


function Categories() {
    const headingRef = useReveal()
    const gridRef = useReveal()

    return (
        <section className="bg-ivory py-[130px]">
            <div className="container">

                {/* Heading */}
                <div ref={headingRef} className="reveal mb-[60px]">
                    <div className="text-[0.78rem] uppercase tracking-[0.24em] text-wood-2">
                        What We Craft
                    </div>

                    <h2 className="mt-3.5 font-serif text-[clamp(2rem,4vw,3.1rem)] font-normal leading-tight text-brown">
                        Five rooms.
                        <br />
                        One standard of craft.
                    </h2>
                </div>

                {/* Category cards */}
                <div ref={gridRef} className="reveal-stagger grid grid-cols-1 gap-px border border-brass/30 bg-brass/30 sm:grid-cols-2 lg:grid-cols-5">
                    {categories.map((category, i) => (
                        <div
                            key={category.number}
                            className="reveal group relative flex min-h-[280px] flex-col justify-end overflow-hidden bg-ivory px-[22px] py-9 transition-all duration-500 hover:-translate-y-1 hover:bg-ivory-2 hover:shadow-[0_18px_45px_rgba(58,42,30,0.10)]"
                            style={{ '--i': i }}
                        >
                            {/* Hover glow */}
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#DEC48E_0%,transparent_55%)] opacity-0 transition duration-500 group-hover:opacity-[0.16]" />

                            <div className="relative z-10">

                                {/* Number */}
                                <div className="mb-5 font-serif text-sm italic text-wood-2">
                                    {category.number}
                                </div>

                                {/* Icon */}
                                <div className="mb-[18px] text-wood-2 transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105">
                                    <Icon type={category.icon} />
                                </div>

                                {/* Title */}
                                <h3 className="font-serif text-[1.15rem] font-medium text-brown">
                                    {category.title}
                                </h3>

                                {/* Description */}
                                <p className="mt-2 text-[0.78rem] leading-[1.5] text-wood-2">
                                    {category.description}
                                </p>

                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default Categories