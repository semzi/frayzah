import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const sections = [
  {
    heading: '1. Acceptance of Terms',
    body: 'By accessing and using this website, you accept and agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you should not use our website or services.',
  },
  {
    heading: '2. Services',
    body: 'Frayzah Services Limited provides engineering, procurement, construction, project and cost management, and quantitative risk analysis consultancy services. All deliverables are provided in accordance with the specific terms agreed upon in each client engagement.',
  },
  {
    heading: '3. Intellectual Property',
    body: 'All content on this website, including text, graphics, logos, and software, is the property of Frayzah Services Limited or its licensors and is protected by applicable copyright and intellectual property laws. You may not reproduce or distribute any content without prior written permission.',
  },
  {
    heading: '4. Limitation of Liability',
    body: 'This website and its content are provided for general informational purposes only. Frayzah Services Limited shall not be liable for any direct, indirect, incidental, or consequential damages arising from the use of, or reliance upon, the information provided on this website.',
  },
  {
    heading: '5. Governing Law',
    body: 'These terms shall be governed by and construed in accordance with the laws of the Federal Republic of Nigeria. Any disputes arising out of these terms shall be subject to the exclusive jurisdiction of the competent courts of Nigeria.',
  },
  {
    heading: '6. Contact Us',
    body: 'If you have questions or concerns about these Terms of Service, please contact us via email at info@frayzah.com.',
  },
]

export default function TermsOfService() {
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
            Terms of Service
          </motion.h1>
        </div>
      </div>

      <div className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <p className="text-gray-500 text-lg leading-relaxed mb-12">
            These Terms of Service govern your use of the Frayzah Services Limited website and the services we provide.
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