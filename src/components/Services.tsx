import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { services } from '../data/services'

type ServiceEntry = {
  id: string
  title: string
  indent: number
  num?: string
}

function buildFlatList(): ServiceEntry[] {
  const result: ServiceEntry[] = []
  let mainCount = 0
  for (const s of services) {
    mainCount += 1
    result.push({ id: s.id, title: s.title, indent: 0, num: String(mainCount).padStart(2, '0') })
    if (s.children) {
      for (const child of s.children) {
        result.push({ id: child.id, title: child.title, indent: 1 })
        if (child.children) {
          for (const grandchild of child.children) {
            result.push({ id: grandchild.id, title: grandchild.title, indent: 2 })
          }
        }
      }
    }
  }
  return result
}

const flatServices = buildFlatList()

function ServiceTrigger({
  service,
  index,
  isActive,
  onVisible,
}: {
  service: ServiceEntry
  index: number
  isActive: boolean
  onVisible: (index: number) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, {
    margin: '-45% 0px -45% 0px',
  })
  const navigate = useNavigate()

  useEffect(() => {
    if (isInView) {
      onVisible(index)
    }
  }, [isInView, index, onVisible])

  const paddingLeft = service.indent === 0 ? 'pl-0' : service.indent === 1 ? 'pl-8' : 'pl-16'

  return (
    <div
      ref={ref}
      data-service-trigger
      onClick={() => navigate(`/services/${service.id}`)}
      className={`py-10 lg:py-14 border-t border-gray-200 first:border-t-0 cursor-pointer group ${paddingLeft}`}
    >
      <div className="flex items-baseline gap-5 md:gap-8">
        {service.indent === 0 && (
          <span
            className={`font-sans text-xs md:text-sm tracking-[0.25em] transition-colors duration-300 ${
              isActive ? 'text-brand-burgundy' : 'text-gray-300'
            }`}
          >
            {service.num}
          </span>
        )}
        <motion.h3
          animate={{
            opacity: isActive ? 1 : 0.3,
            x: isActive ? 12 : 0,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className={`font-serif tracking-tight leading-tight transition-colors duration-300 ${
            service.indent === 0
              ? 'text-3xl md:text-5xl font-medium'
              : service.indent === 1
              ? 'text-2xl md:text-3xl font-medium'
              : 'text-xl md:text-2xl font-normal'
          } ${isActive ? 'text-brand-burgundy' : 'text-gray-400 group-hover:text-gray-600'}`}
        >
          {service.title}
        </motion.h3>
        <svg
          className={`w-5 h-5 md:w-6 md:h-6 ml-auto self-center text-brand-burgundy opacity-0 group-hover:opacity-100 translate-x-[-8px] group-hover:translate-x-0 transition-all duration-300 ${
            isActive ? 'opacity-100 translate-x-0' : ''
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
        </svg>
      </div>
    </div>
  )
}

export default function Services() {
  const [active, setActive] = useState(0)

  const handleInView = useCallback((index: number) => {
    setActive(index)
  }, [])

  return (
    <section id="services" className="py-24 md:py-36 bg-brand-light">
      <div className="max-w-[90rem] mx-auto px-6 lg:px-16">
        {/* Scroll-triggered split container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 relative items-start">

          {/* Left: Sticky "Our Services" block */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
            <p className="text-brand-burgundy text-sm tracking-[0.3em] uppercase mb-4 font-sans font-medium">
              What We Do
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight mb-6">
              Our Services
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed max-w-xl mb-10">
              Comprehensive, integrated solutions across the oil and gas value chain, engineered for safety, efficiency, and commercial precision.
            </p>

            <Link
              to={`/services/${flatServices[active].id}`}
              className="inline-flex items-center gap-3.5 px-7 py-3.5 bg-brand-burgundy text-white rounded-full font-medium shadow-lg hover:shadow-xl hover:bg-brand-burgundy/95 transition-all duration-300 hover:translate-x-1.5"
            >
              Explore this service
              <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>

          {/* Right: Scrolling list of service names */}
          <div className="lg:col-span-7 flex flex-col">
            {flatServices.map((service, i) => (
              <ServiceTrigger
                key={service.id}
                service={service}
                index={i}
                isActive={active === i}
                onVisible={handleInView}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
