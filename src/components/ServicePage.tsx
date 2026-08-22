import { motion } from 'framer-motion'
import { Link, useParams } from 'react-router-dom'
import React, { useRef } from 'react'
import { getService, services, findParentService } from '../data/services'

const icons = [
  <svg key="1" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.1-5.1m0 0L11.42 4.97m-5.1 5.1H21M3 3v18" /></svg>,
  <svg key="2" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" /></svg>,
  <svg key="3" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" /></svg>,
  <svg key="4" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  <svg key="5" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>,
  <svg key="6" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" /></svg>,
  <svg key="7" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /></svg>,
  <svg key="8" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605" /></svg>,
]

const cardThemes = [
  'bg-brand-burgundy text-white',
  'bg-brand-dark text-white',
  'bg-brand-light text-brand-dark border border-gray-200',
  'bg-white text-brand-dark border border-gray-200',
]

function ServiceCard({
  item,
  index,
  icon,
}: {
  item: string
  index: number
  icon: React.ReactNode
}) {
  const theme = cardThemes[index % cardThemes.length]
  const isLight = theme.includes('brand-light') || theme.includes('bg-white')

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.3) }}
      className={`p-6 md:p-7 rounded-2xl flex flex-col gap-4 ${theme}`}
    >
      <div className={`w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 ${
        isLight ? 'bg-brand-burgundy/10 text-brand-burgundy' : 'bg-white/20 text-white'
      }`}>
        {icon}
      </div>
      <p className="font-serif text-lg md:text-xl font-medium leading-snug">{item}</p>
    </motion.div>
  )
}

function ChildServiceCard({
  child,
  index,
}: {
  child: { id: string; title: string; tagline: string; items?: string[]; children?: any[] }
  index: number
}) {
  const theme = cardThemes[index % cardThemes.length]
  const isLight = theme.includes('brand-light') || theme.includes('bg-white')
  const hasSubChildren = child.children && child.children.length > 0
  const itemCount = hasSubChildren ? child.children!.length : (child.items?.length || 0)

  return (
    <Link to={`/services/${child.id}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.3) }}
        className={`p-6 md:p-7 rounded-2xl flex flex-col gap-4 ${theme} hover:scale-[1.02] transition-transform duration-300 cursor-pointer h-full`}
      >
        <div className={`w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 ${
          isLight ? 'bg-brand-burgundy/10 text-brand-burgundy' : 'bg-white/20 text-white'
        }`}>
          {icons[index % icons.length]}
        </div>
        <h3 className="font-serif text-xl md:text-2xl font-medium leading-snug">{child.title}</h3>
        <p className={`text-sm leading-relaxed ${isLight ? 'text-gray-600' : 'text-white/80'}`}>
          {child.tagline}
        </p>
        <div className={`mt-auto pt-4 flex items-center gap-2 text-sm font-medium ${isLight ? 'text-brand-burgundy' : 'text-white/90'}`}>
          <span>{hasSubChildren ? `${itemCount} services` : `${itemCount} items`}</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </div>
      </motion.div>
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

            <div className="mt-12 pt-8 border-t border-gray-200">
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
          </motion.div>

          {/* Right column */}
          <div>
            {hasChildren ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.children!.map((child, i) => (
                  <ChildServiceCard
                    key={child.id}
                    child={child}
                    index={i}
                  />
                ))}
              </div>
            ) : hasItems ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.items.map((item, i) => (
                  <ServiceCard
                    key={item}
                    item={item}
                    index={i}
                    icon={icons[i % icons.length]}
                  />
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  )
}
