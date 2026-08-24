import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function ContactCTA() {
  return (
    <section className="bg-brand-light px-0">
      <div className="w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="w-full bg-brand-burgundy text-white px-6 md:px-16 lg:px-24 py-24 md:py-18 flex flex-col items-center text-center"
        >
          <h2 className="font-serif text-4xl md:text-6xl font-medium tracking-tight mb-6 max-w-3xl leading-tight">
            Ready to power your next project?
          </h2>
          <p className="text-white/70 text-lg leading-relaxed max-w-2xl mb-10">
            Let&rsquo;s discuss how our engineering, procurement, human capacity development, project and cost management expertise can support safe and efficient delivery.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 bg-white text-brand-burgundy px-8 py-4 text-sm font-medium tracking-tight rounded-full shadow-lg hover:shadow-xl hover:bg-gray-100 transition-all duration-300 hover:translate-x-1.5"
          >
            Contact Us
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}