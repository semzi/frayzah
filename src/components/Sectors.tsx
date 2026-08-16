import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const sectors = [
  {
    name: 'Oil and Gas',
    description:
      'Integrated engineering, procurement, and project delivery across the oil and gas value chain.',
    icon: (
      <svg className="w-12 h-12 md:w-16 md:h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 12c5.343 0 8.25-5.858 10.5-10.5C14.997 6.142 17.907 12 23.25 12c-5.343 0-8.25 5.858-10.5 10.5C11.003 17.858 8.093 12 2.25 12z"
        />
      </svg>
    ),
  },
  {
    name: 'Infrastructure',
    description:
      'Strategic planning and delivery of resilient infrastructure that powers growth and communities.',
    icon: (
      <svg className="w-12 h-12 md:w-16 md:h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z"
        />
      </svg>
    ),
  },
]

export default function Sectors() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section ref={ref} className="py-24 md:py-32 bg-white">
      <div className="max-w-[90rem] mx-auto px-6 lg:px-16">
        <div className="text-center mb-16 md:mb-20">
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="text-brand-burgundy text-sm tracking-[0.3em] uppercase mb-4 font-sans font-medium"
          >
            Where We Operate
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight"
          >
            Our Sectors
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 max-w-4xl mx-auto">
          {sectors.map((sector, i) => (
            <motion.div
              key={sector.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group text-center"
            >
              <motion.div
                className="w-44 h-44 md:w-56 md:h-56 mx-auto flex items-center justify-center rounded-full bg-brand-light border border-gray-200 text-gray-400 group-hover:text-white group-hover:bg-brand-burgundy group-hover:border-brand-burgundy transition-all duration-500 cursor-pointer"
                whileHover={{
                  scale: 1.08,
                  transition: { duration: 0.4 },
                }}
              >
                {sector.icon}
              </motion.div>
              <h3 className="mt-8 font-serif text-3xl md:text-4xl font-medium tracking-tight text-brand-dark group-hover:text-brand-burgundy transition-colors duration-300">
                {sector.name}
              </h3>
              <p className="mt-4 text-gray-500 text-base md:text-lg leading-relaxed max-w-sm mx-auto">
                {sector.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}