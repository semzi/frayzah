import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const sections = [
  {
    heading: '1. Information We Collect',
    body: 'We may collect information you provide directly to us, such as your name, email address, phone number, and message details when you contact us through our website forms. We also collect basic technical information such as browser type, device information, and pages visited to improve our website experience.',
  },
  {
    heading: '2. How We Use Your Information',
    body: 'The information we collect is used to respond to your enquiries, provide and improve our services, manage our relationship with clients and partners, and comply with legal and regulatory obligations. We do not sell your personal information to third parties.',
  },
  {
    heading: '3. Data Sharing',
    body: 'We only share personal information with trusted service providers who help us operate our website and business, or when required by law. Any third parties we engage with are bound by confidentiality and data protection obligations.',
  },
  {
    heading: '4. Data Security',
    body: 'We take reasonable technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction. While we strive to protect your data, no method of transmission over the internet is completely secure.',
  },
  {
    heading: '5. Your Rights',
    body: 'You have the right to request access to, correction of, or deletion of your personal information. You may also object to certain processing activities. To exercise any of these rights, please contact us using the details provided on our contact page.',
  },
  {
    heading: '6. Contact Us',
    body: 'If you have any questions about this Privacy Policy or how your data is handled, please reach out via email at info@frayzah.com.',
  },
]

export default function PrivacyPolicy() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section className="bg-white">
      <div ref={ref} className="pt-40 pb-20 md:pt-48 md:pb-28 bg-brand-light">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="text-brand-burgundy text-sm tracking-[0.3em] uppercase mb-4 font-sans font-medium"
          >
            Legal
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-5xl md:text-6xl font-medium tracking-tight"
          >
            Privacy Policy
          </motion.h1>
        </div>
      </div>

      <div className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <p className="text-gray-500 text-lg leading-relaxed mb-12">
            This Privacy Policy explains how Frayzah Services Limited collects, uses, and protects your information when you visit our website.
          </p>
          <div className="space-y-10">
            {sections.map((section, i) => (
              <motion.div
                key={section.heading}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="border-l-2 border-brand-burgundy/20 pl-6"
              >
                <h2 className="font-serif text-2xl md:text-3xl font-medium mb-3">{section.heading}</h2>
                <p className="text-gray-500 leading-relaxed">{section.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}