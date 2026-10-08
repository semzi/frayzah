import { motion } from 'framer-motion'
import { Link, useParams } from 'react-router-dom'
import { useRef } from 'react'
import { getService, services, findParentService } from '../data/services'
import type { Service } from '../data/services'

function ServiceRow({
  item,
  index,
}: {
  item: string
  index: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
      className="group relative flex items-center gap-5 px-6 md:px-8 py-5 md:py-6 hover:bg-brand-burgundy/[0.04] transition-colors duration-300"
    >
      <span className="font-sans text-xs font-semibold tracking-[0.2em] text-brand-burgundy/50 w-8 shrink-0">
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="h-8 w-px bg-gray-200 group-hover:bg-brand-burgundy/40 transition-colors duration-300 shrink-0" />
      <p className="font-serif text-[17px] md:text-lg font-medium leading-snug text-brand-dark group-hover:text-brand-burgundy transition-colors duration-300">
        {item}
      </p>
      <svg
        className="w-5 h-5 ml-auto shrink-0 text-brand-burgundy opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
      </svg>
      <span className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-brand-burgundy transition-transform duration-500 group-hover:scale-x-100" />
    </motion.div>
  )
}

function ChildServiceCard({
  child,
  index,
  total,
}: {
  child: Service
  index: number
  total: number
}) {
  const hasSubChildren = child.children && child.children.length > 0
  const itemCount = hasSubChildren ? child.children!.length : (child.items?.length || 0)

  return (
    <Link to={`/services/${child.id}`} className="group block h-full">
      <motion.article
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.55, delay: Math.min(index * 0.08, 0.3) }}
        className="flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-white border border-gray-200/80 shadow-[0_2px_20px_-8px_rgba(0,0,0,0.12)] hover:shadow-[0_24px_60px_-16px_rgba(107,22,48,0.35)] hover:-translate-y-1.5 hover:border-brand-burgundy/25 transition-all duration-500"
      >
        <div className="relative h-44 md:h-48 overflow-hidden shrink-0">
          <img
            src={child.image}
            alt={child.title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <span className="absolute top-4 left-4 inline-flex items-center rounded-full bg-white/90 backdrop-blur px-3 py-1 font-sans text-[11px] font-semibold tracking-[0.18em] text-brand-burgundy">
            {String(index + 1).padStart(2, '0')} — {String(total).padStart(2, '0')}
          </span>
          <span className="absolute bottom-4 left-5 inline-flex items-center gap-1.5 text-white/90 text-xs font-medium tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            {hasSubChildren ? `${itemCount} specialised services` : `${itemCount} capabilities`}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6 md:p-7">
          <p className="font-sans text-[11px] font-semibold tracking-[0.22em] uppercase text-brand-burgundy/70 mb-3">
            Specialised service
          </p>
          <h3 className="font-serif text-xl md:text-2xl font-medium leading-tight tracking-tight text-brand-dark group-hover:text-brand-burgundy transition-colors duration-300">
            {child.title}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-gray-500 line-clamp-3">
            {child.tagline}
          </p>
          <div className="mt-auto pt-6">
            <div className="flex items-center justify-between border-t border-gray-100 pt-5">
            <span className="text-sm font-semibold text-brand-dark group-hover:text-brand-burgundy transition-colors duration-300">
              Explore service
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-brand-dark transition-all duration-300 group-hover:bg-brand-burgundy group-hover:border-brand-burgundy group-hover:text-white">
              <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </span>
            </div>
          </div>
        </div>
      </motion.article>
    </Link>
  )
}

export default function ServicePage() {
  const { id } = useParams()
  const service = getService(id)
  const parentService = id ? findParentService(id) : undefined
  const contentRef = useRef<HTMLDivElement>(null)

  if (!service) {
    return (
      <div className="min-h-screen bg-brand-light flex items-center justify-center">
        <p className="text-gray-500 text-lg">Service not found.</p>
      </div>
    )
  }

  const hasChildren = service.children && service.children.length > 0
  const hasItems = service.items && service.items.length > 0

  return (
    <div className="min-h-screen bg-brand-light">
      {/* Hero */}
      <section className="relative pt-24 pb-10 md:pt-32 md:pb-14 overflow-hidden bg-black z-0">
        <motion.div
          className="absolute -inset-[100%] -z-10 opacity-70"
          style={{
            background: 'conic-gradient(from 0deg, black, #6b1630, black, #6b1630, black)',
            filter: 'blur(100px)'
          }}
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 12, ease: "linear", repeat: Infinity }}
        />
        <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[60rem] h-[60rem] rounded-full bg-white/5 blur-3xl -z-10" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-white/80 text-sm font-medium hover:text-white transition-colors mb-4 md:mb-8"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7M4 12h16" />
            </svg>
            Back to Home
          </Link>

          <h1
            className="font-serif italic text-white font-medium leading-[1] tracking-tight"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 3rem)' }}
          >
            {service.title}
          </h1>
        </div>
      </section>

      {/* Content */}
      <section ref={contentRef} className="pt-10 md:pt-14 pb-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12">
          {/* Left column: description */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:sticky lg:top-24 lg:self-start"
          >
            <p className="text-brand-burgundy text-sm tracking-[0.2em] uppercase mb-6 font-sans font-medium">
              {service.tagline}
            </p>
            <div className="h-px bg-brand-burgundy w-16 mb-8" />
            <p className="text-gray-600 text-lg leading-relaxed max-w-3xl mb-10">{service.overview}</p>

            {hasItems && (
              <>
                <h2 className="font-serif text-2xl md:text-3xl mb-6 font-medium text-brand-dark">
                  What We Offer
                </h2>
                <p className="text-gray-500 leading-relaxed">Every engagement is supported by a focused set of services, delivered with precision and in line with industry best practice.</p>
              </>
            )}

            {hasChildren && (
              <>
                <h2 className="font-serif text-2xl md:text-3xl mb-6 font-medium text-brand-dark">
                  Our Services
                </h2>
                <p className="text-gray-500 leading-relaxed">
                  Explore our specialised service lines below, each designed to deliver focused expertise and measurable value.
                </p>
              </>
            )}

            {parentService && (
              <div className="mt-12 mb-8">
                <Link
                  to={`/services/${parentService.id}`}
                  className="inline-flex items-center gap-2 text-brand-burgundy/70 text-sm font-medium hover:text-brand-burgundy transition-colors duration-300"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 19l-7-7 7-7M4 12h16" />
                  </svg>
                  Back to {parentService.title}
                </Link>
              </div>
            )}
          </motion.div>

          {/* Right column: cards */}
          <div className="min-w-0">
            {hasChildren ? (
              <div className="flex flex-col gap-5">
                {service.children!.map((child, i) => (
                  <ChildServiceCard
                    key={child.id}
                    child={child}
                    index={i}
                    total={service.children!.length}
                  />
                ))}
              </div>
            ) : hasItems ? (
              <div className="overflow-hidden rounded-[1.5rem] bg-white border border-gray-200/80 shadow-[0_2px_20px_-8px_rgba(0,0,0,0.1)] divide-y divide-gray-100">
                <div className="flex items-center justify-between px-6 md:px-8 py-5 bg-brand-dark text-white">
                  <span className="font-sans text-[11px] font-semibold tracking-[0.22em] uppercase text-white/70">
                    Capabilities
                  </span>
                  <span className="font-sans text-[11px] font-semibold tracking-[0.22em] uppercase rounded-full bg-brand-burgundy px-3 py-1">
                    {service.items.length} items
                  </span>
                </div>
                {service.items.map((item, i) => (
                  <ServiceRow
                    key={item}
                    item={item}
                    index={i}
                  />
                ))}
              </div>
            ) : null}
          </div>
        </div>

        {/* Other Services: after the cards */}
        <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-16 pt-8 border-t border-gray-200">
          <p className="text-gray-500 text-xs tracking-[0.2em] uppercase mb-5 font-sans font-bold">
            Other Services
          </p>
          <div className="space-y-0">
            {services
              .filter((s) => s.id !== id)
              .map((s) => (
                <div key={s.id}>
                  <Link
                    to={`/services/${s.id}`}
                    className="group flex items-center gap-3 text-brand-burgundy font-serif text-base md:text-lg hover:gap-5 transition-all duration-300 py-2"
                  >
                    {s.title}
                    <svg
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </Link>
                  {s.children?.map((child) => (
                    <div key={child.id} className="ml-4 border-l-[2px] border-brand-burgundy/40">
                      <Link
                        to={`/services/${child.id}`}
                        className="group flex items-center gap-3 text-brand-burgundy font-serif text-sm md:text-base hover:gap-5 transition-all duration-300 py-1.5 pl-4"
                      >
                        {child.title}
                        <svg
                          className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                      </Link>
                      {child.children?.map((grandchild) => (
                        <div key={grandchild.id} className="ml-4 border-l-[2px] border-gray-300">
                          <Link
                            to={`/services/${grandchild.id}`}
                            className="group flex items-center gap-3 text-brand-burgundy/85 font-serif text-xs md:text-sm hover:gap-5 transition-all duration-300 py-1 pl-4"
                          >
                            {grandchild.title}
                            <svg
                              className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={2}
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                            </svg>
                          </Link>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              ))}
          </div>
        </div>
      </section>
    </div>
  )
}
