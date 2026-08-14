import { motion } from 'framer-motion'

export default function MissionVision() {
  return (
    <div className="bg-white pb-24 md:pb-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 gap-0 shadow-2xl rounded-3xl overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="p-12 md:p-16 bg-brand-burgundy text-white min-h-[24rem] flex flex-col justify-center"
          >
            <p className="text-white/40 text-xs tracking-[0.2em] uppercase mb-6">Our Mission</p>
            <h3 className="font-serif text-3xl md:text-4xl font-medium leading-snug mb-6">
              To deliver integrated solutions that power progress
            </h3>
            <p className="text-white/70 leading-relaxed">
              Across the oil and gas value chain, with a strong foundation in engineering and
              procurement, ensuring safe and efficient project delivery for our clients.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="p-12 md:p-16 bg-brand-dark text-white min-h-[24rem] flex flex-col justify-center"
          >
            <p className="text-white/40 text-xs tracking-[0.2em] uppercase mb-6">Our Vision</p>
            <h3 className="font-serif text-3xl md:text-4xl font-medium leading-snug mb-6">
              To be the trusted partner of choice
            </h3>
            <p className="text-white/70 leading-relaxed">
              For engineering, procurement, project and cost management consultancy, shaping the
              future of energy through innovation, precision, and reliability.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}