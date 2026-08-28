const milestones = [
  {
    year: '2020',
    description: 'Founded by Abul Kalam Bhuiyan',
  },
  {
    year: '2021',
    description: 'Opened the Agrabad showroom',
  },
  {
    year: '2024',
    description: 'Exhibited at the International Furniture Fair, Chattogram',
  },
  {
    year: '2025',
    description: 'Joined the Chamber of Commerce',
  },
  {
    year: '2026',
    description: 'Nationwide BFIOA recognition',
  },
]

function Milestones() {
  return (
    <section className="overflow-hidden bg-teal px-0 py-[130px] pb-[150px] text-ivory">
      <div className="container">

        {/* Heading */}
        <div className="mb-20">
          <div className="text-[0.78rem] uppercase tracking-[0.24em] text-brass-light">
            Since 2020
          </div>

          <h2 className="mt-3.5 font-serif text-[clamp(2rem,4vw,3.1rem)] font-normal">
            Six years, one craft.
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">

          {/* Timeline line */}
          <div className="absolute left-0 right-0 top-0 h-px bg-brass/30" />

          <div className="grid grid-cols-1 gap-12 pt-5 sm:grid-cols-2 lg:grid-cols-5">
            {milestones.map((milestone) => (
              <div
                key={milestone.year}
                className="relative pr-5"
              >

                {/* Timeline dot */}
                <div className="absolute -top-[25px] left-0 h-[9px] w-[9px] rounded-full border border-brass bg-teal" />

                {/* Year */}
                <div className="font-serif text-[1.3rem] italic text-brass-light">
                  {milestone.year}
                </div>

                {/* Description */}
                <p className="mt-3 max-w-[170px] text-[0.82rem] font-light leading-[1.6] text-ivory/60">
                  {milestone.description}
                </p>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  )
}

export default Milestones