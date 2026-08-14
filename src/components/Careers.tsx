import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function CareersCTA() {
  return (
    <section id="careers" className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="grid md:grid-cols-[1.5fr_auto] items-center gap-10 md:gap-16 bg-brand-light border border-brand-burgundy/15 rounded-3xl p-10 md:p-16 overflow-hidden"
        >
          <div>
            <p className="text-brand-burgundy text-sm tracking-[0.3em] uppercase mb-4 font-sans font-medium">
              Careers
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-medium tracking-tight leading-tight mb-4">
              Build Your Future With Us
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed max-w-xl">
              Join a team of multidisciplinary experts shaping the future of energy. Explore open roles, opportunities to grow, and a culture built on trust.
            </p>
          </div>
          <Link
            to="/careers"
            className="inline-flex items-center gap-3 justify-center self-start md:self-auto px-8 py-4 bg-brand-burgundy text-white rounded-full font-medium text-sm tracking-tight shadow-lg hover:shadow-xl hover:bg-brand-burgundy/95 transition-all duration-300 hover:translate-x-1.5"
          >
            Explore Careers
            <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}