import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'

const perks = [
  {
    title: 'Professional Growth',
    description: 'Access industry-leading training, AACE certification preparation, and mentorship programs.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
      </svg>
    ),
  },
  {
    title: 'Global Impact',
    description: 'Contribute to major energy infrastructure projects that shape the industry landscape.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
  },
  {
    title: 'Collaborative Culture',
    description: 'Work alongside multidisciplinary experts in an environment that values teamwork and innovation.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
  },
  {
    title: 'Competitive Benefits',
    description: 'Enjoy comprehensive compensation packages, flexible work arrangements, and wellness programs.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
]

const openRoles = [
  {
    title: 'Senior Cost Engineer',
    location: 'Lagos, Nigeria',
    type: 'Full-time',
  },
  {
    title: 'Planning & Scheduling Engineer',
    location: 'Lagos, Nigeria',
    type: 'Full-time',
  },
  {
    title: 'Procurement Officer',
    location: 'Lagos, Nigeria',
    type: 'Full-time',
  },
  {
    title: 'HSE Advisor',
    location: 'Lagos, Nigeria',
    type: 'Full-time',
  },
  {
    title: 'Junior Estimator',
    location: 'Lagos, Nigeria',
    type: 'Full-time',
  },
]

export default function CareersPage() {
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
            Careers
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight leading-tight mb-8 max-w-4xl"
          >
            Build Your Future With Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-gray-500 text-lg md:text-xl leading-relaxed max-w-2xl"
          >
            Join a team of multidisciplinary experts shaping the future of energy. We provide the platform, mentorship, and opportunities for you to grow and make a meaningful impact.
          </motion.p>
        </div>
      </div>

      {/* Why Work With Us */}
      <div className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-brand-burgundy text-sm tracking-[0.3em] uppercase mb-4 font-sans font-medium"
          >
            Why Work With Us
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl font-medium tracking-tight mb-16"
          >
            A Culture Built For Growth
          </motion.h2>

          <div className="grid sm:grid-cols-2 gap-6">
            {perks.map((perk, i) => (
              <motion.div
                key={perk.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-8 md:p-10 bg-brand-light hover:bg-brand-burgundy hover:text-white group transition-all duration-500 rounded-3xl"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-brand-burgundy/10 text-brand-burgundy mb-6 group-hover:bg-white/20 group-hover:text-white transition-all duration-500 rounded-full">
                  {perk.icon}
                </div>
                <h3 className="font-serif text-2xl font-medium mb-3">{perk.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed group-hover:text-white/70 transition-colors duration-500">
                  {perk.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Open Roles */}
      <div className="py-24 md:py-32 bg-brand-light">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-brand-burgundy text-sm tracking-[0.3em] uppercase mb-4 font-sans font-medium"
          >
            Open Positions
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl font-medium tracking-tight mb-16"
          >
            Current Openings
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="border border-dashed border-gray-300 rounded-3xl py-20 px-8 flex flex-col items-center text-center"
          >
            {/* Icon */}
            <div className="w-16 h-16 flex items-center justify-center bg-brand-burgundy/10 rounded-full mb-6">
              <svg className="w-7 h-7 text-brand-burgundy" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
              </svg>
            </div>

            <h3 className="font-serif text-2xl md:text-3xl font-medium tracking-tight mb-3">
              No Current Openings
            </h3>
            <p className="text-gray-500 text-base leading-relaxed max-w-md mb-8">
              We don't have any open roles at the moment, but we're always interested in hearing from talented individuals. Send us your CV and we'll keep you in mind for future opportunities.
            </p>

            <a
              href="mailto:enquiries@frayzah.com?subject=CV%20Submission%20%E2%80%94%20Frayzah%20Services"
              className="inline-flex items-center gap-3 bg-brand-burgundy text-white pl-7 pr-2 py-2.5 text-sm font-medium tracking-tight rounded-full hover:bg-brand-burgundy/90 transition-colors duration-300"
            >
              Submit Your CV
              <span className="w-9 h-9 flex items-center justify-center bg-white/20 rounded-full">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}