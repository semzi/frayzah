import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Services from './Services'

const storyBlocks = [
  {
    label: 'Who We Are',
    heading: 'Unlock our expertise to drive success across industries.',
    body: 'We deliver integrated solutions that power progress across the oil and gas value chain. With a strong foundation in engineering and procurement, we partner with clients to ensure safe and efficient project delivery.',
    image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?w=800&q=80',
  },
  {
    label: 'What Drives Us',
    heading: 'Multidisciplinary expertise that extends beyond traditional boundaries.',
    body: 'Our expertise extends into project management and cost engineering consultancy. We help organizations optimize resources, manage risk, and build the technical and operational capabilities needed to thrive in a rapidly evolving energy landscape.',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80',
  },
  {
    label: 'How We Work',
    heading: 'Precision, insight, and reliability at every stage.',
    body: 'Driven by innovation and guided by industry best practices, our team is committed to delivering value at every stage — from concept to completion. Whether supporting large-scale infrastructure, decommissioning projects, or enhancing workforce competencies.',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80',
  },
]

function HeroIntro() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-20%' })

  return (
    <div className="bg-white py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-brand-burgundy text-xs tracking-[0.3em] uppercase mb-4 font-sans font-medium"
        >
          About Frayzah
        </motion.p>
        <h1
          ref={ref}
          className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.1] mb-8 max-w-4xl"
        >
          <span className={isInView ? 'opacity-100' : 'opacity-0'}>We build </span>
          <motion.span
            initial={{ color: '#1a1a1a' }}
            animate={isInView ? { color: '#6b1630' } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative inline mr-[0.3em] font-bold"
          >
            partnerships,
            <motion.span
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
              className="absolute bottom-0 left-0 right-0 h-[3px] md:h-[4px] bg-brand-burgundy origin-left"
            />
          </motion.span>
          <span className={isInView ? 'opacity-100' : 'opacity-0'}> strengthen </span>
          <motion.span
            initial={{ color: '#1a1a1a' }}
            animate={isInView ? { color: '#6b1630' } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="relative inline mr-[0.3em] font-bold"
          >
            capabilities,
            <motion.span
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
              className="absolute bottom-0 left-0 right-0 h-[3px] md:h-[4px] bg-brand-burgundy origin-left"
            />
          </motion.span>
          <span className={isInView ? 'opacity-100' : 'opacity-0'}> and help shape the future of </span>
          <motion.span
            initial={{ color: '#1a1a1a' }}
            animate={isInView ? { color: '#6b1630' } : {}}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="relative inline font-bold"
          >
            energy.
            <motion.span
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.6, delay: 1.0, ease: "easeOut" }}
              className="absolute bottom-0 left-0 right-0 h-[3px] md:h-[4px] bg-brand-burgundy origin-left"
            />
          </motion.span>
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-500 text-lg md:text-xl leading-relaxed max-w-3xl"
        >
          At Frayzah Services, our work is guided by a clear purpose: to deliver reliable, high-quality solutions that support progress in the oil and gas industry. We are committed to building lasting partnerships, driven by expertise, trust, and a dedication to continuous improvement.
        </motion.p>
      </div>
    </div>
  )
}

function StoryBlock({ block, index }: { block: typeof storyBlocks[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  // As the card scrolls under the sticky point, it shrinks slightly and fades a touch
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94])
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.75])

  // Exquisite colors for cards:
  // Card 0: bg-brand-dark (Deep gray/black)
  // Card 1: bg-brand-burgundy (Rich wine red)
  // Card 2: bg-zinc-900 (Elegant charcoal black)
  const bgClasses = [
    'bg-brand-dark text-white',
    'bg-brand-burgundy text-white',
    'bg-zinc-900 text-white'
  ]
  const bgClass = bgClasses[index % bgClasses.length]

  return (
    <div
      ref={ref}
      className="sticky"
      style={{ top: `${100 + index * 36}px` }}
    >
<motion.div
          style={{ scale, opacity }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className={`relative origin-center w-full min-h-[30rem] md:min-h-[32rem] rounded-3xl overflow-hidden mb-16 last:mb-6 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.65)] grid grid-cols-1 lg:grid-cols-12 items-stretch ${bgClass}`}
        >
          {/* Learn more link - top corner */}
          <Link
            to="/about"
            className="absolute top-6 right-6 z-10 inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase font-sans font-medium text-white bg-black/20 backdrop-blur-sm border border-white/30 rounded-full px-4 py-2 hover:bg-black/40 hover:border-white/60 transition-all duration-300"
          >
            Learn more
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        {/* Text column */}
        <div className={`lg:col-span-7 p-8 md:p-12 lg:p-16 flex flex-col justify-center ${index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'}`}>
          <span className="inline-block self-start text-xs tracking-[0.2em] uppercase mb-6 font-sans font-medium px-4 py-1.5 rounded-full border border-white/30 text-white">
            {block.label}
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium leading-[1.15] mb-6 text-white">
            {block.heading}
          </h2>
          <p className="text-lg leading-relaxed text-white/80 max-w-2xl">{block.body}</p>
        </div>

        {/* Image column (stretches to edge, no padding) */}
        <div className={`lg:col-span-5 relative w-full min-h-[22rem] lg:min-h-full overflow-hidden ${index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}`}>
          <img
            src={block.image}
            alt={block.label}
            className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
      </motion.div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about">
      <HeroIntro />

      {/* Story Blocks */}
      <div className="w-full px-4 md:px-8 lg:px-12 pt-16 pb-4 bg-brand-light">
        <div className="max-w-[90rem] mx-auto">
          {storyBlocks.map((block, i) => (
            <StoryBlock key={block.label} block={block} index={i} />
          ))}
        </div>
      </div>

      {/* Our Services */}
      <Services />
    </section>
  )
}
