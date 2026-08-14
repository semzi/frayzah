import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export const coreValues = [
  {
    title: 'Integrity',
    description: 'The foundation of our practice. We deal with our clients and partners with utmost transparency and professionalism.',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&q=80',
  },
  {
    title: 'Excellence',
    description: 'Defines how we approach every engagement. We deliver services that are precise, insightful, and actionable.',
    image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?w=600&q=80',
  },
  {
    title: 'Professionalism',
    description: 'Shapes how we present our expertise and serve our clients. We conduct every interaction with competence and reliability.',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&q=80',
  },
  {
    title: 'Safety',
    description: 'Integral to how we plan, advise, and deliver. We promote environments where people, projects, and assets are protected.',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80',
  },
]

export default function CoreValues() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <div ref={ref} className="bg-brand-light py-24 md:py-32">
      <div className="max-w-[90rem] mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 relative items-start">

          {/* Left: Sticky Heading */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6 }}
              className="text-brand-burgundy text-sm tracking-[0.3em] uppercase mb-4 font-sans font-medium"
            >
              Our Core Values
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight mb-6"
            >
              What We Stand For
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-gray-500 text-lg leading-relaxed max-w-xl"
            >
              Four principles shape how we engage with clients, partners, and projects — guiding every decision towards results you can trust.
            </motion.p>
          </div>

          {/* Right: Numbered Values List */}
          <div className="lg:col-span-7 flex flex-col">
            {coreValues.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="group py-10 md:py-12 border-t border-gray-200 first:border-t-0"
              >
                <div className="flex items-center gap-6 md:gap-10">
                  <span className="font-serif text-xl md:text-2xl text-brand-burgundy/60 group-hover:text-brand-burgundy transition-colors duration-300">
                    0{i + 1}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-serif text-3xl md:text-4xl font-medium tracking-tight mb-3 group-hover:text-brand-burgundy transition-colors duration-300">
                      {value.title}
                    </h3>
                    <p className="text-gray-500 text-base md:text-lg leading-relaxed max-w-xl">
                      {value.description}
                    </p>
                  </div>
                  <div className="hidden md:block w-20 h-20 lg:w-24 lg:h-24 rounded-full overflow-hidden flex-shrink-0 group-hover:ring-2 group-hover:ring-brand-burgundy/30 transition-all duration-300">
                    <img
                      src={value.image}
                      alt={value.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}