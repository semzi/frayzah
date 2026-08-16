import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'

type NavLink = { name: string; href: string } | { name: string; to: string }

const navLinks: NavLink[] = [
  { name: 'Home', to: '/#home' },
  { name: 'About', to: '/about' },
]

const serviceLinks = [
  { name: 'Engineering', href: '/services/engineering' },
  { name: 'Procurement', href: '/services/procurement' },
  { name: 'Construction', href: '/services/construction' },
  { name: 'Project & Cost Management', href: '/services/project-cost' },
  { name: 'Cost Estimating', href: '/services/cost-estimating' },
  { name: 'Quantitative Risk Analysis', href: '/services/risk-analysis' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'
  const solid = isHome ? scrolled : true

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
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
          {/* Logo */}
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

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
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
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full right-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-gray-100 py-2 overflow-hidden"
                  >
                    {serviceLinks.map((service) => (
                      <Link
                        key={service.name}
                        to={service.href}
                        className="block px-5 py-3 text-sm text-gray-600 hover:text-brand-burgundy hover:bg-brand-burgundy/5 transition-colors duration-200"
                      >
                        {service.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Careers */}
            <Link
              to="/careers"
              className={`text-sm font-medium tracking-wide transition-all duration-300 inline-block hover:scale-105 hover:-rotate-2 ${
                solid ? 'text-gray-700 hover:text-brand-burgundy' : 'text-white/85 hover:text-white'
              }`}
            >
              Careers
            </Link>

            {/* Contact Button */}
            <Link
              to="/contact"
              className={`inline-flex items-center gap-2 pl-5 pr-2 py-2 text-sm font-medium tracking-tight rounded-full transition-colors duration-300 ${
                scrolled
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
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span
              className={`w-6 h-0.5 transition-all duration-300 ${
                solid ? 'bg-brand-dark' : 'bg-white'
              } ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`}
            />
            <span
              className={`w-6 h-0.5 transition-all duration-300 ${
                solid ? 'bg-brand-dark' : 'bg-white'
              } ${mobileOpen ? 'opacity-0' : ''}`}
            />
            <span
              className={`w-6 h-0.5 transition-all duration-300 ${
                solid ? 'bg-brand-dark' : 'bg-white'
              } ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`}
            />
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
            className="md:hidden bg-white border-t border-gray-100"
          >
            <div className="px-6 py-6 space-y-4">
              {navLinks.map((link) =>
                'to' in link ? (
                  <Link
                    key={link.name}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className="block text-gray-700 font-medium hover:text-brand-burgundy transition-colors"
                  >
                    {link.name}
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block text-gray-700 font-medium hover:text-brand-burgundy transition-colors"
                  >
                    {link.name}
                  </a>
                )
              )}

              {/* Mobile Services */}
              <div>
                <button
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className="flex items-center gap-1.5 text-gray-700 font-medium hover:text-brand-burgundy transition-colors"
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
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden ml-4 mt-2 space-y-2"
                    >
                      {serviceLinks.map((service) => (
                        <Link
                          key={service.name}
                          to={service.href}
                          onClick={() => setMobileOpen(false)}
                          className="block text-sm text-gray-500 hover:text-brand-burgundy transition-colors"
                        >
                          {service.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                to="/careers"
                onClick={() => setMobileOpen(false)}
                className="block text-gray-700 font-medium hover:text-brand-burgundy transition-colors"
              >
                Careers
              </Link>

              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-2 bg-brand-burgundy text-white pl-5 pr-2 py-2 text-sm font-medium tracking-tight rounded-full"
              >
                Contact
                <span className="w-7 h-7 flex items-center justify-center bg-white/20 rounded-full">
                  <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
