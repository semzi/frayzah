import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import MissionVision from './MissionVision'
import CoreValues from './CoreValues'

const highlights = [
  { value: '100+', label: 'Years of combined expertise' },
  { value: '6', label: 'Integrated service lines' },
  { value: 'End-to-end', label: 'Concept to commissioning support' },
  { value: 'Safety-first', label: 'Culture across every project' },
]

export default function AboutPage() {
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' })

  return (
    <section className="bg-white">
      {/* Page Header */}
      <div ref={headerRef} className="pt-40 pb-24 md:pt-48 md:pb-32 bg-brand-light">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.p
            initial={{ opacity: 0 }}
            animate={isHeaderInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="text-brand-burgundy text-sm tracking-[0.3em] uppercase mb-6 font-sans font-medium"
          >
            About Frayzah
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight leading-[0.95] mb-8 max-w-4xl"
          >
            Powering progress across the oil and gas value chain.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-gray-500 text-lg md:text-xl leading-relaxed max-w-3xl"
          >
            Frayzah Services Limited is an engineering, procurement, project and cost management consultancy built on
            a strong foundation of technical expertise, trust, and a dedication to safe, efficient project delivery.
          </motion.p>
        </div>
      </div>

      {/* Brand Story */}
      <div className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-brand-burgundy text-sm tracking-[0.3em] uppercase mb-4 font-sans font-medium"
              >
                Who We Are
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="font-serif text-4xl md:text-5xl font-medium tracking-tight mb-6"
              >
                A partner you can rely on at every stage.
              </motion.h2>
              <p className="text-gray-500 text-lg leading-relaxed">
                From concept development and feasibility studies, through FEED and detailed engineering, to
                procurement, construction, commissioning, and project close-out, we help clients execute complex
                projects with precision and confidence. Our work is guided by a clear purpose: to deliver reliable,
                high-quality solutions that support progress in the oil and gas industry.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="p-8 bg-brand-light rounded-3xl"
                >
                  <p className="font-serif text-4xl md:text-5xl text-brand-burgundy font-medium mb-3">{item.value}</p>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <MissionVision />

      {/* What We Stand For */}
      <CoreValues />

      {/* CTA */}
      <div className="bg-white pb-24 md:pb-32">
        <div className="max-w-7xl mx-auto mt-10 px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-medium tracking-tight mb-6">
              Let&rsquo;s build something together
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed max-w-2xl mx-auto mb-10">
              Explore our services or get in touch to discuss how we can support your next project.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/#services"
                className="inline-flex items-center gap-3 px-8 py-4 bg-brand-burgundy text-white rounded-full font-medium text-sm tracking-tight shadow-lg hover:shadow-xl hover:bg-brand-burgundy/95 transition-all duration-300 hover:translate-x-1.5"
              >
                Our Services
                <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-brand-burgundy border border-brand-burgundy rounded-full font-medium text-sm tracking-tight hover:bg-brand-burgundy/5 transition-all duration-300"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}