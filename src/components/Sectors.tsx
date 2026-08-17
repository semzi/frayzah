import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const sectors = [
  {
    name: 'Oil and Gas',
    description:
      'Integrated engineering, procurement, and project delivery across the oil and gas value chain.',
    image: '/Sectors - Oil and Gas.jpg',
  },
  {
    name: 'Infrastructure',
    description:
      'Strategic planning and delivery of resilient infrastructure that powers growth and communities.',
    image: '/Sectors - Infrastructure.jpg',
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
                className="w-44 h-44 md:w-56 md:h-56 mx-auto flex items-center justify-center rounded-full bg-brand-light border border-gray-200 text-gray-400 group-hover:border-brand-burgundy transition-all duration-500 cursor-pointer overflow-hidden"
                whileHover={{
                  scale: 1.08,
                  transition: { duration: 0.4 },
                }}
              >
                <img
                  src={sector.image}
                  alt={sector.name}
                  className="w-full h-full object-cover"
                />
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