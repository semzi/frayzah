import { motion } from 'framer-motion'

const items = [
  'Integrity',
  'Excellence',
  'Professionalism',
  'Safety',
  'Innovation',
  'Reliability',
  'Partnership',
  'Precision',
]

const repeated = [...items, ...items, ...items, ...items]

export default function Marquee() {
  return (
    <div className="bg-brand-dark py-6 overflow-hidden border-t border-b border-white/10">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="flex items-center gap-0 whitespace-nowrap"
      >
        {repeated.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="font-serif text-xl md:text-2xl text-white/80 px-6 md:px-10 font-medium tracking-wider uppercase">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-burgundy flex-shrink-0" />
          </span>
        ))}
      </motion.div>
    </div>
  )
}
