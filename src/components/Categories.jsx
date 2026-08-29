import Icon from './Icons'

const categories = [
    {
        number: '01',
        title: 'Living Room',
        description: 'Sofas, coffee tables, TV units, consoles',
        icon: 'sofa',
        image: '/images/living-room.webp',
    },
    {
        number: '02',
        title: 'Bedroom',
        description: 'Beds, wardrobes, dressing & bedside tables',
        icon: 'bed',
        image: '/images/bedroom.avif',
    },
    {
        number: '03',
        title: 'Dining',
        description: 'Dining tables, chairs, cabinets',
        icon: 'dining',
        image: '/images/dining.jfif',
    },
    {
        number: '04',
        title: 'Office & Study',
        description: 'Executive tables, bookshelves, workstations',
        icon: 'office',
        image: '/images/luxury-office.jpg',
    },
    {
        number: '05',
        title: 'Bespoke',
        description: 'Built to your own space, size, and taste',
        icon: 'custom',
        image: '/images/bespoke.jpg',
    },
]

function Categories() {
    return (
        <section className="w-full max-w-full overflow-x-hidden bg-ivory py-[130px]">
            <div className="container min-w-0">

                {/* Heading */}
                <div className="mb-[60px]">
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
                <div className="grid min-w-0 grid-cols-1 gap-px overflow-hidden border border-brass/30 bg-brass/30 sm:grid-cols-2 lg:grid-cols-5">

                    {categories.map((category) => (
                        <div
                            key={category.number}
                            className="group relative min-w-0 min-h-[360px] flex flex-col justify-end overflow-hidden bg-ivory transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(58,42,30,0.10)]"
                        >

                            {/* Image */}
                            <img
                                src={category.image}
                                alt={category.title}
                                className="absolute inset-0 h-full w-full max-w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                loading="lazy"
                            />

                            {/* Hover glow */}
                            <div className="absolute inset-0 bg-gradient-to-t from-teal/95 via-teal/45 to-transparent" />

                            {/* Card content */}
                            <div className="relative z-10 min-w-0 px-[22px] py-9">

                                {/* Number */}
                                <div className="mb-5 font-serif text-sm italic text-brass-light">
                                    {category.number}
                                </div>

                                {/* Icon */}
                                <div className="mb-[18px] text-brass-light transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105">
                                    <Icon type={category.icon} />
                                </div>

                                {/* Title */}
                                <h3 className="font-serif text-[1.15rem] font-medium text-ivory">
                                    {category.title}
                                </h3>

                                {/* Description */}
                                <p className="mt-2 break-words text-[0.78rem] leading-[1.5] text-ivory/70">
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