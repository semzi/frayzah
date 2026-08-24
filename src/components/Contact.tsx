import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'
import Select from './Select'
import { sendEmail } from '../lib/sendEmail'

const subjectLabels: Record<string, string> = {
  general: 'General Inquiry',
  engineering: 'Engineering Services',
  procurement: 'Procurement Services',
  construction: 'Construction Management',
  project: 'Project & Cost Management',
  capacity: 'Human Capacity Development',
  careers: 'Careers',
}

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [sending, setSending] = useState(false)
  const [dialog, setDialog] = useState<{ open: boolean; success: boolean; message: string }>({
    open: false,
    success: false,
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const { firstName, lastName, email, phone, subject, message } = formData
    const subjectLabel = subjectLabels[subject] || 'General Inquiry'

    if (!email) {
      setDialog({ open: true, success: false, message: 'Please provide your email address so we can confirm receipt.' })
      return
    }

    setSending(true)
    try {
      await sendEmail({
        to: 'enquiries@frayzah.com',
        subject: `New website enquiry — ${subjectLabel}`,
        content: `
          <h2>New Website Enquiry</h2>
          <p><strong>Name:</strong> ${firstName} ${lastName}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
          <p><strong>Subject:</strong> ${subjectLabel}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        `,
      })

      await sendEmail({
        to: email,
        subject: `${firstName}, thank you for your message!`,
        content: `
          <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #1a1a1a; max-width: 600px; margin: 0 auto; border: 1px solid #eaeaea; border-radius: 8px; overflow: hidden;">
            <div style="background-color: #6b1630; padding: 40px 20px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 500; letter-spacing: -0.5px;">We've Received Your Message</h1>
            </div>
            <div style="padding: 40px 30px; background-color: #ffffff;">
              <p style="font-size: 16px; line-height: 1.6; margin-top: 0; color: #333333;">Hi ${firstName},</p>
              <p style="font-size: 16px; line-height: 1.6; color: #555555;">Thank you for reaching out to Frayzah Services. We appreciate you taking the time to write to us. Our team is currently reviewing your inquiry and will respond as quickly as possible.</p>
              <p style="font-size: 16px; line-height: 1.6; color: #555555;">If your request is urgent, please feel free to reach out to us directly through the channels below:</p>
              
              <div style="background-color: #f9f9f9; border-left: 4px solid #6b1630; padding: 20px; margin: 30px 0; border-radius: 0 8px 8px 0;">
                <p style="margin: 0 0 10px 0; font-size: 15px; color: #333333;"><strong>Nigeria:</strong> <a href="tel:+2348179070835" style="color: #6b1630; text-decoration: none; font-weight: 500;">+234 817 907 0835</a></p>
                <p style="margin: 0 0 10px 0; font-size: 15px; color: #333333;"><strong>United Kingdom:</strong> <a href="tel:+447448573216" style="color: #6b1630; text-decoration: none; font-weight: 500;">+44 7448 573 216</a></p>
                <p style="margin: 0; font-size: 15px; color: #333333;"><strong>Email:</strong> <a href="mailto:enquiries@frayzah.com" style="color: #6b1630; text-decoration: none; font-weight: 500;">enquiries@frayzah.com</a></p>
              </div>
              
              <p style="font-size: 16px; line-height: 1.6; margin-bottom: 0; color: #333333;">Best regards,<br/><strong style="color: #1a1a1a;">The Frayzah Services Team</strong></p>
            </div>
            <div style="background-color: #f1f1f1; padding: 24px 20px; text-align: center; border-top: 1px solid #eaeaea;">
              <p style="font-size: 12px; color: #888888; margin: 0;">&copy; ${new Date().getFullYear()} Frayzah Services Limited. All rights reserved.</p>
            </div>
          </div>
        `,
      })

      setFormData({ firstName: '', lastName: '', email: '', phone: '', subject: '', message: '' })
      setDialog({ open: true, success: true, message: 'Your message has been sent. A confirmation email is on its way to you.' })
    } catch {
      setDialog({ open: true, success: false, message: 'We could not send your message right now. Please try again or reach us at enquiries@frayzah.com.' })
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="py-32 bg-brand-light">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-[1fr_400px] gap-20">
          {/* Form */}
          <div ref={ref}>
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6 }}
              className="text-brand-burgundy text-sm tracking-[0.3em] uppercase mb-6 font-sans font-medium"
            >
              Contact Us
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl font-medium mb-8"
            >
              Get In Touch
            </motion.h2>

            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 bg-white border border-gray-200 text-gray-900 text-sm focus:outline-none focus:border-brand-burgundy transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 bg-white border border-gray-200 text-gray-900 text-sm focus:outline-none focus:border-brand-burgundy transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 bg-white border border-gray-200 text-gray-900 text-sm focus:outline-none focus:border-brand-burgundy transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 bg-white border border-gray-200 text-gray-900 text-sm focus:outline-none focus:border-brand-burgundy transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <Select
                  options={[
                    { value: 'general', label: 'General Inquiry' },
                    { value: 'engineering', label: 'Engineering Services' },
                    { value: 'procurement', label: 'Procurement Services' },
                    { value: 'construction', label: 'Construction Management' },
                    { value: 'project', label: 'Project & Cost Management' },
                    { value: 'capacity', label: 'Human Capacity Development' },
                    { value: 'careers', label: 'Careers' },
                  ]}
                  value={formData.subject}
                  onChange={(subject) => setFormData({ ...formData, subject })}
                  placeholder="Select a subject"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full px-4 py-3.5 bg-white border border-gray-200 text-gray-900 text-sm focus:outline-none focus:border-brand-burgundy transition-colors resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center gap-3 bg-brand-burgundy text-white pl-7 pr-2 py-2 text-sm font-medium tracking-tight hover:bg-brand-burgundy/90 transition-colors duration-300 rounded-full disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {sending ? 'Sending...' : 'Send Message'}
                <span className="w-9 h-9 flex items-center justify-center bg-white/20 rounded-full">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </button>
            </motion.form>
          </div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:pt-20"
          >
            <div className="bg-brand-burgundy text-white p-12">
              <h3 className="font-serif text-2xl font-medium mb-8">Get in Touch</h3>

              <div className="space-y-6">
                <div>
                  <p className="text-white/50 text-xs tracking-[0.2em] uppercase mb-2">Telephone</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <img src="https://flagcdn.com/w20/ng.png" alt="Nigeria" width="20" className="rounded-sm" />
                      <a href="tel:+2348179070835" className="text-lg font-light hover:text-white/80 transition-colors">
                        +234 817 907 0835
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <img src="https://flagcdn.com/w20/gb.png" alt="United Kingdom" width="20" className="rounded-sm" />
                      <a href="tel:+447448573216" className="text-lg font-light hover:text-white/80 transition-colors">
                        +44 7448 573 216
                      </a>
                    </div>
                  </div>
                </div>

                <div className="w-full h-px bg-white/20" />

                <div>
                  <p className="text-white/50 text-xs tracking-[0.2em] uppercase mb-2">Email</p>
                  <a href="mailto:enquiries@frayzah.com" className="text-lg font-light hover:text-white/80 transition-colors">
                    enquiries@frayzah.com
                  </a>
                </div>

                <div className="w-full h-px bg-white/20" />

                <div>
                  <p className="text-white/50 text-xs tracking-[0.2em] uppercase mb-2">Locations</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <img src="https://flagcdn.com/w20/ng.png" alt="Nigeria" width="20" className="rounded-sm" />
                      <span className="text-lg font-light">Nigeria</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <img src="https://flagcdn.com/w20/gb.png" alt="United Kingdom" width="20" className="rounded-sm" />
                      <span className="text-lg font-light">United Kingdom</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-white/20">
                <p className="text-white/50 text-xs tracking-[0.2em] uppercase mb-4">Follow Us</p>
                <div className="flex gap-3">
                  <a href="#" aria-label="LinkedIn" className="w-10 h-10 flex items-center justify-center text-white/60 hover:text-white transition-all duration-300">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  </a>
                  <a href="#" aria-label="Facebook" className="w-10 h-10 flex items-center justify-center text-white/60 hover:text-white transition-all duration-300">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  </a>
                  <a href="#" aria-label="Instagram" className="w-10 h-10 flex items-center justify-center text-white/60 hover:text-white transition-all duration-300">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678a6.162 6.162 0 100 12.324 6.162 6.162 0 100-12.324zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405a1.441 1.441 0 11-2.882 0 1.441 1.441 0 012.882 0z"/></svg>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Confirmation Dialog */}
      <AnimatePresence>
        {dialog.open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-brand-dark/60 backdrop-blur-sm px-6"
            onClick={() => setDialog({ ...dialog, open: false })}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 md:p-10 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
                className={`mx-auto w-16 h-16 flex items-center justify-center rounded-full mb-6 ${
                  dialog.success ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'
                }`}
              >
                {dialog.success ? (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                  </svg>
                )}
              </motion.div>

              <h3 className={`font-serif text-2xl md:text-3xl font-medium tracking-tight mb-3 ${dialog.success ? 'text-brand-dark' : 'text-red-600'}`}>
                {dialog.success ? 'Message Sent' : 'Something Went Wrong'}
              </h3>
              <p className="text-gray-500 leading-relaxed mb-8">{dialog.message}</p>

              <button
                onClick={() => setDialog({ ...dialog, open: false })}
                className={`inline-flex w-full justify-center items-center px-7 py-3.5 rounded-full font-medium text-white transition-colors duration-300 ${
                  dialog.success ? 'bg-brand-burgundy hover:bg-brand-burgundy/90' : 'bg-brand-dark hover:bg-brand-dark/90'
                }`}
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
