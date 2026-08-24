import { motion, type Variants } from 'framer-motion'

const titleLine1 = 'Expertise that Drives'
const titleLine2 = 'Project Success'

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.4,
    },
  },
}

const wordReveal: Variants = {
  hidden: { clipPath: 'inset(100% 0 -20% 0)', y: 40 },
  show: {
    clipPath: 'inset(0% 0 -20% 0)',
    y: 0,
    transition: { duration: 0.8, ease: [0.33, 1, 0.68, 1] },
  },
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Hero() {
  return (
    <section id="home" className="relative h-[88vh] w-full overflow-hidden">
      {/* Video Background */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="absolute inset-0"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          poster="/favicon.svg"
        >
          <source src="/frayzah-hero-bg.webm" type="video/webm" />
        </video>
      </motion.div>

      {/* Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="absolute inset-0 bg-black/60"
      />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-start pt-28 pb-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-7xl mx-auto px-6 lg:px-12 w-full text-left"
        >
          <div className="max-w-5xl">
            {/* Subtitle */}
            <motion.div variants={fadeUp} className="flex items-center justify-start gap-4 mb-4">
              <p className="text-white/60 text-xs tracking-[0.25em] uppercase font-sans font-medium">
                Engineering &bull; Procurement &bull; Project & Cost Management
              </p>
            </motion.div>

            {/* Title */}
            <div className="mb-8">
              <div className="flex flex-col">
                <motion.div variants={wordReveal}>
                  <span className="font-serif text-white text-5xl sm:text-6xl md:text-7xl lg:text-[4.75rem] font-bold leading-[1.0] tracking-[-0.05em] block">
                    {titleLine1}
                  </span>
                </motion.div>
                <motion.div variants={wordReveal}>
                  <span className="font-serif text-white text-5xl sm:text-6xl md:text-7xl lg:text-[4.75rem] font-bold leading-[1.0] tracking-[-0.05em] block">
                    {titleLine2}
                  </span>
                </motion.div>
              </div>
            </div>

            {/* Description */}
            <motion.p
              variants={fadeUp}
              className="text-white/50 text-base md:text-lg leading-relaxed mb-6 max-w-lg font-normal"
            >
              Integrated engineering, procurement, project and cost management
              consultancy powering progress across the oil and gas value chain.
            </motion.p>

            {/* Buttons */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-start">
              <motion.a
                href="#about"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-3 bg-white text-brand-dark pl-7 pr-2 py-2 text-sm font-medium tracking-tight hover:bg-gray-100 transition-colors duration-300 rounded-full"
              >
                Our Story
                <span className="w-9 h-9 flex items-center justify-center bg-brand-burgundy rounded-full">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </motion.a>
              <motion.a
                href="#services"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-3 bg-white/15 backdrop-blur-md text-white pl-7 pr-2 py-2 text-sm font-medium tracking-tight hover:bg-white/25 transition-colors duration-300 rounded-full border border-white/30"
              >
                Our Services
                <span className="w-9 h-9 flex items-center justify-center bg-white rounded-full">
                  <svg className="w-4 h-4 text-brand-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-10 right-10 hidden md:flex flex-col items-center gap-3"
      >
        <span className="text-white/40 text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <div className="relative w-px h-10 bg-white/10 overflow-hidden">
          <motion.div
            animate={{ y: ['-100%', '100%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 bg-white/60"
          />
        </div>
      </motion.div>
    </section>
  )
}
