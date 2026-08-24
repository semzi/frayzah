import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { services } from '../data/services'
import type { Service } from '../data/services'

type NavLink = { name: string; href: string } | { name: string; to: string }

const navLinks: NavLink[] = [
  { name: 'Home', to: '/#home' },
  { name: 'About', to: '/about' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [hoveredService, setHoveredService] = useState<Service | null>(null)
  const [subPanelTop, setSubPanelTop] = useState(0)
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [mobileLevel, setMobileLevel] = useState(1)
  const [mobileActiveService, setMobileActiveService] = useState<Service | null>(null)
  const [mobileActiveChild, setMobileActiveChild] = useState<Service | null>(null)
  const location = useLocation()
  const isHome = location.pathname === '/'
  const solid = isHome ? scrolled : true

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setMobileLevel(1)
    setMobileActiveService(null)
    setMobileActiveChild(null)
  }, [location])

  const resetMobile = () => {
    setMobileOpen(false)
    setMobileLevel(1)
    setMobileActiveService(null)
    setMobileActiveChild(null)
  }

  const openServicesMenu = () => {
    if (closeTimeout.current) {
      clearTimeout(closeTimeout.current)
      closeTimeout.current = null
    }
    setServicesOpen(true)
  }

  const scheduleCloseServicesMenu = () => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current)
    closeTimeout.current = setTimeout(() => {
      setServicesOpen(false)
      setHoveredService(null)
      closeTimeout.current = null
    }, 180)
  }

  useEffect(() => () => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        solid
          ? 'bg-white/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center" aria-label="Frayzah Services - Home">
            <img
              src={solid ? '/logo-color.svg' : '/logo-white.svg'}
              alt="Frayzah Services"
              className="h-10 w-auto transition-all duration-500"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) =>
              'to' in link ? (
                <Link
                  key={link.name}
                  to={link.to}
                  className={`text-sm font-medium tracking-wide transition-all duration-300 inline-block hover:scale-105 hover:-rotate-2 ${
                    solid ? 'text-gray-700 hover:text-brand-burgundy' : 'text-white/85 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium tracking-wide transition-all duration-300 inline-block hover:scale-105 hover:-rotate-2 ${
                    solid ? 'text-gray-700 hover:text-brand-burgundy' : 'text-white/85 hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              )
            )}

            {/* Services Dropdown - Desktop hover flyout */}
            <div
              className="relative"
              onMouseEnter={openServicesMenu}
              onMouseLeave={scheduleCloseServicesMenu}
            >
              <button
                className={`text-sm font-medium tracking-wide transition-all duration-300 inline-flex items-center gap-1.5 hover:scale-105 hover:-rotate-2 ${
                  solid ? 'text-gray-700 hover:text-brand-burgundy' : 'text-white/85 hover:text-white'
                }`}
              >
                Services
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <div className="absolute top-full right-0 pt-2">
                    {/* Main panel */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="w-72 bg-white rounded-xl shadow-xl border border-gray-100 py-1 overflow-hidden relative"
                    >
                      {services.map((service, idx) => (
                        <div key={service.id}>
                          {idx > 0 && <div className="mx-5 border-t border-gray-100" />}
                          <div
                            onMouseEnter={(e) => {
                              if (service.children) {
                                setHoveredService(service)
                                setSubPanelTop(e.currentTarget.offsetTop)
                              } else {
                                setHoveredService(null)
                              }
                            }}
                          >
                            <Link
                              to={`/services/${service.id}`}
                              className={`flex items-center justify-between px-5 py-3 text-sm transition-colors duration-200 ${
                                hoveredService?.id === service.id
                                  ? 'text-brand-burgundy bg-brand-burgundy/5'
                                  : 'text-gray-700 hover:text-brand-burgundy hover:bg-brand-burgundy/5'
                              } font-medium`}
                            >
                              {service.title}
                              {service.children && (
                                <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                              )}
                            </Link>
                          </div>
                        </div>
                      ))}
                    </motion.div>

                    {/* Sub-panel: positioned to the left, bridged with padding so hover isn't lost */}
                    <AnimatePresence>
                      {hoveredService?.children && (
                        <div
                          className="absolute right-full pr-2"
                          style={{ top: subPanelTop }}
                        >
                          <motion.div
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 10 }}
                            transition={{ duration: 0.2 }}
                            className="w-72 bg-white rounded-xl shadow-xl border border-gray-100 py-1 overflow-hidden"
                          >
                          <div className="px-5 py-2.5 border-b border-gray-100">
                            <p className="text-xs text-gray-400 uppercase tracking-wider font-sans">{hoveredService.title}</p>
                          </div>
                          {hoveredService.children.map((child, idx) => (
                            <div key={child.id}>
                              {idx > 0 && <div className="mx-5 border-t border-gray-100" />}
                              <Link
                                to={`/services/${child.id}`}
                                className="block px-5 py-3 text-sm text-gray-600 font-medium hover:text-brand-burgundy hover:bg-brand-burgundy/5 transition-colors duration-200"
                              >
                                {child.title}
                              </Link>
                              {child.children?.map((grandchild) => (
                                <Link
                                  key={grandchild.id}
                                  to={`/services/${grandchild.id}`}
                                  className="block px-8 py-2 text-xs text-gray-400 hover:text-brand-burgundy hover:bg-brand-burgundy/5 transition-colors duration-200"
                                >
                                  {grandchild.title}
                                </Link>
                              ))}
                            </div>
                          ))}
                          <div className="mx-5 border-t border-gray-100 mt-1" />
                          <Link
                            to={`/services/${hoveredService.id}`}
                            className="flex items-center gap-2 px-5 py-3 text-sm text-brand-burgundy font-medium hover:bg-brand-burgundy/5 transition-colors duration-200"
                          >
                            View all
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                            </svg>
                          </Link>
                          </motion.div>
                        </div>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/careers"
              className={`text-sm font-medium tracking-wide transition-all duration-300 inline-block hover:scale-105 hover:-rotate-2 ${
                solid ? 'text-gray-700 hover:text-brand-burgundy' : 'text-white/85 hover:text-white'
              }`}
            >
              Careers
            </Link>

            <Link
              to="/contact"
              className={`inline-flex items-center gap-2 pl-5 pr-2 py-2 text-sm font-medium tracking-tight rounded-full transition-colors duration-300 ${
                solid
                  ? 'bg-brand-burgundy text-white hover:bg-brand-burgundy/90'
                  : 'bg-white text-brand-dark hover:bg-gray-100'
              }`}
            >
              Contact
              <span className={`w-7 h-7 flex items-center justify-center rounded-full ${
                solid ? 'bg-white/20' : 'bg-brand-burgundy'
              }`}>
                <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => {
              setMobileOpen(!mobileOpen)
              setMobileLevel(1)
              setMobileActiveService(null)
              setMobileActiveChild(null)
            }}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span className={`w-6 h-0.5 transition-all duration-300 ${solid ? 'bg-brand-dark' : 'bg-white'} ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-6 h-0.5 transition-all duration-300 ${solid ? 'bg-brand-dark' : 'bg-white'} ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`w-6 h-0.5 transition-all duration-300 ${solid ? 'bg-brand-dark' : 'bg-white'} ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="relative overflow-hidden min-h-[300px]">
              {/* Level 1: Main nav + parent services */}
              <motion.div
                className="px-6 py-6 space-y-3"
                animate={{ x: mobileLevel > 1 ? '-100%' : '0%' }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                style={{ position: mobileLevel > 1 ? 'absolute' : 'relative', width: '100%', top: 0, left: 0 }}
              >
                {navLinks.map((link) =>
                  'to' in link ? (
                    <Link key={link.name} to={link.to} onClick={resetMobile} className="block text-gray-700 font-medium hover:text-brand-burgundy transition-colors">
                      {link.name}
                    </Link>
                  ) : (
                    <a key={link.name} href={link.href} onClick={resetMobile} className="block text-gray-700 font-medium hover:text-brand-burgundy transition-colors">
                      {link.name}
                    </a>
                  )
                )}

                <div className="border-t border-gray-200 pt-3">
                  {services.map((service, idx) => (
                    <div key={service.id}>
                      {idx > 0 && <div className="border-t border-gray-100" />}
                      {service.children ? (
                        <button
                          onClick={() => { setMobileActiveService(service); setMobileLevel(2); }}
                          className="flex items-center justify-between w-full py-2.5 text-gray-700 font-medium hover:text-brand-burgundy transition-colors text-sm"
                        >
                          {service.title}
                          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      ) : (
                        <Link to={`/services/${service.id}`} onClick={resetMobile} className="block py-2.5 text-gray-700 font-medium hover:text-brand-burgundy transition-colors text-sm">
                          {service.title}
                        </Link>
                      )}
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-200 pt-3">
                  <Link to="/careers" onClick={resetMobile} className="block text-gray-700 font-medium hover:text-brand-burgundy transition-colors">
                    Careers
                  </Link>
                </div>
                <Link to="/contact" onClick={resetMobile} className="inline-flex items-center gap-2 bg-brand-burgundy text-white pl-5 pr-2 py-2 text-sm font-medium tracking-tight rounded-full">
                  Contact
                  <span className="w-7 h-7 flex items-center justify-center bg-white/20 rounded-full">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </Link>
              </motion.div>

              {/* Level 2: Sub-services */}
              <AnimatePresence>
                {mobileLevel >= 2 && mobileActiveService && (
                  <motion.div
                    className="absolute inset-0 px-6 py-6 overflow-y-auto"
                    initial={{ x: '100%' }}
                    animate={{ x: mobileLevel >= 3 ? '-100%' : '0%' }}
                    exit={{ x: '100%' }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <button
                      onClick={() => { setMobileLevel(1); setMobileActiveService(null); setMobileActiveChild(null); }}
                      className="flex items-center gap-2 text-sm text-gray-500 hover:text-brand-burgundy transition-colors mb-5"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11 19l-7-7 7-7M4 12h16" />
                      </svg>
                      Back
                    </button>

                    <h3 className="text-gray-900 font-semibold text-base mb-4">{mobileActiveService.title}</h3>

                    <div className="space-y-0">
                      {mobileActiveService.children!.map((child, idx) => (
                        <div key={child.id}>
                          {idx > 0 && <div className="border-t border-gray-100" />}
                          {child.children ? (
                            <button
                              onClick={() => { setMobileActiveChild(child); setMobileLevel(3); }}
                              className="flex items-center justify-between w-full py-2.5 text-sm text-gray-600 font-medium hover:text-brand-burgundy transition-colors"
                            >
                              {child.title}
                              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                            </button>
                          ) : (
                            <Link to={`/services/${child.id}`} onClick={resetMobile} className="block py-2.5 text-sm text-gray-600 font-medium hover:text-brand-burgundy transition-colors">
                              {child.title}
                            </Link>
                          )}
                        </div>
                      ))}
                    </div>

                    <Link
                      to={`/services/${mobileActiveService.id}`}
                      onClick={resetMobile}
                      className="inline-flex items-center gap-2 mt-6 text-brand-burgundy text-sm font-medium hover:gap-3 transition-all duration-300"
                    >
                      View all
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Level 3: Sub-sub-services */}
              <AnimatePresence>
                {mobileLevel >= 3 && mobileActiveChild && (
                  <motion.div
                    className="absolute inset-0 px-6 py-6 overflow-y-auto"
                    initial={{ x: '100%' }}
                    animate={{ x: '0%' }}
                    exit={{ x: '100%' }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <button
                      onClick={() => { setMobileLevel(2); setMobileActiveChild(null); }}
                      className="flex items-center gap-2 text-sm text-gray-500 hover:text-brand-burgundy transition-colors mb-5"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11 19l-7-7 7-7M4 12h16" />
                      </svg>
                      Back
                    </button>

                    <h3 className="text-gray-900 font-semibold text-base mb-4">{mobileActiveChild.title}</h3>

                    <div className="space-y-0">
                      {mobileActiveChild.children!.map((grandchild, idx) => (
                        <div key={grandchild.id}>
                          {idx > 0 && <div className="border-t border-gray-100" />}
                          <Link
                            to={`/services/${grandchild.id}`}
                            onClick={resetMobile}
                            className="block py-2.5 text-sm text-gray-600 font-medium hover:text-brand-burgundy transition-colors"
                          >
                            {grandchild.title}
                          </Link>
                        </div>
                      ))}
                    </div>

                    <Link
                      to={`/services/${mobileActiveChild.id}`}
                      onClick={resetMobile}
                      className="inline-flex items-center gap-2 mt-6 text-brand-burgundy text-sm font-medium hover:gap-3 transition-all duration-300"
                    >
                      View all
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
