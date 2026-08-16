import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export const coreValues = [
  {
    title: 'Integrity',
    description: 'The foundation of our practice. We deal with our clients and partners with utmost transparency and professionalism.',
    icon: (
      <svg className="w-9 h-9" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: 'Excellence',
    description: 'Defines how we approach every engagement. We deliver services that are precise, insightful, and actionable.',
    icon: (
      <svg className="w-9 h-9" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
  },
  {
    title: 'Professionalism',
    description: 'Shapes how we present our expertise and serve our clients. We conduct every interaction with competence and reliability.',
    icon: (
      <svg className="w-9 h-9" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
      </svg>
    ),
  },
  {
    title: 'Safety',
    description: 'Integral to how we plan, advise, and deliver. We promote environments where people, projects, and assets are protected.',
    icon: (
      <svg className="w-9 h-9" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
      </svg>
    ),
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

                  {/* Animated Icon Container */}
                  <motion.div
                    className="hidden md:flex w-20 h-20 lg:w-24 lg:h-24 flex-shrink-0 items-center justify-center rounded-full border-2 border-gray-200 group-hover:border-brand-burgundy group-hover:bg-brand-burgundy/5 text-gray-400 group-hover:text-brand-burgundy transition-all duration-500"
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    whileHover={{
                      scale: 1.12,
                      rotate: [0, -6, 6, -3, 0],
                      transition: { duration: 0.4 },
                    }}
                    transition={{ duration: 0.5, delay: i * 0.1 + 0.3 }}
                  >
                    {value.icon}
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}