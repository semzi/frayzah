import { Link } from 'react-router-dom'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-b from-brand-dark to-brand-burgundy text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="mb-6">
              <img src="/logo-white.svg" alt="Frayzah Services" className="h-10 w-auto" />
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Engineering, procurement, project and cost management consultancy limited with
              extensive experience supporting projects across the oil &amp; gas space.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-white/50 mb-6">Navigation</h4>
            <ul className="space-y-3">
              {[
                { name: 'Home', to: '/#home' },
                { name: 'About', to: '/about' },
                { name: 'Services', to: '/#services' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/careers" className="text-sm text-white/60 hover:text-white transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-white/60 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-white/50 mb-6">Services</h4>
            <ul className="space-y-3">
              {[
                { name: 'Engineering', href: '/services/engineering' },
                { name: 'Procurement', href: '/services/procurement' },
                { name: 'Construction', href: '/services/construction' },
              ].map((service) => (
                <li key={service.name}>
                  <Link
                    to={service.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  to="/services/project-cost"
                  className="text-sm text-white/60 hover:text-white transition-colors font-medium"
                >
                  Project & Cost Management
                </Link>
                <ul className="ml-4 mt-2 space-y-2">
                  <li>
                    <Link to="/services/project-management" className="text-xs text-white/40 hover:text-white/70 transition-colors">
                      Project Management
                    </Link>
                  </li>
                  <li>
                    <Link to="/services/cost-management" className="text-xs text-white/40 hover:text-white/70 transition-colors">
                      Cost Management
                    </Link>
                    <ul className="ml-4 mt-1.5 space-y-1.5">
                      <li>
                        <Link to="/services/cost-estimating" className="text-xs text-white/30 hover:text-white/60 transition-colors">
                          Cost Estimating
                        </Link>
                      </li>
                      <li>
                        <Link to="/services/project-controls" className="text-xs text-white/30 hover:text-white/60 transition-colors">
                          Project Controls
                        </Link>
                      </li>
                      <li>
                        <Link to="/services/risk-analysis" className="text-xs text-white/30 hover:text-white/60 transition-colors">
                          Quantitative Risk Analysis
                        </Link>
                      </li>
                    </ul>
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-white/50 mb-6">Contact</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 flex-shrink-0 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                <a href="mailto:enquiries@frayzah.com" className="hover:text-white transition-colors">
                  enquiries@frayzah.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <img src="https://flagcdn.com/w20/ng.png" alt="Nigeria" width="20" className="rounded-sm flex-shrink-0" />
                <a href="tel:+2348179070835" className="hover:text-white transition-colors">
                  +234 817 907 0835
                </a>
              </li>
              <li className="flex items-center gap-2">
                <img src="https://flagcdn.com/w20/gb.png" alt="United Kingdom" width="20" className="rounded-sm flex-shrink-0" />
                <a href="tel:+447448573216" className="hover:text-white transition-colors">
                  +44 7448 573 216
                </a>
              </li>
            </ul>
            <div className="flex gap-3 mt-6">
              <a href="#" onClick={(e) => e.preventDefault()} aria-label="LinkedIn" className="w-9 h-9 flex items-center justify-center text-white/50 hover:text-white transition-all duration-300">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a href="#" onClick={(e) => e.preventDefault()} aria-label="Facebook" className="w-9 h-9 flex items-center justify-center text-white/50 hover:text-white transition-all duration-300">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="#" onClick={(e) => e.preventDefault()} aria-label="Instagram" className="w-9 h-9 flex items-center justify-center text-white/50 hover:text-white transition-all duration-300">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678a6.162 6.162 0 100 12.324 6.162 6.162 0 100-12.324zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405a1.441 1.441 0 11-2.882 0 1.441 1.441 0 012.882 0z"/></svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/30">
            &copy; {currentYear} Frayzah Services Limited. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="text-xs text-white/30 hover:text-white/60 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-xs text-white/30 hover:text-white/60 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
