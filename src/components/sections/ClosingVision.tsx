import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ScrollReveal } from '@/components/ui/ScrollReveal'

const lines = [
  'From early-stage startups building their foundation',
  'to growing enterprises expanding across regions.',
  'From securing your first major client',
  'to managing large-scale operations with confidence.',
  "Whether you're strengthening a local presence",
  'or preparing for national expansion,',
  'Zcaleup grows with you — intelligently, reliably, seamlessly.',
]

export function ClosingVision() {
  return (
    <section id="contact" className="relative section-padding overflow-hidden scroll-mt-[72px]">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-primary-50/15 to-slate-50" />
      <div className="container-narrow relative text-center max-w-3xl mx-auto">
        <ScrollReveal>
          <h2 className="heading-lg mb-6">Built to Power Businesses at Every Stage</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-10">
            See how Zcaleup ERP transforms operational complexity into clarity and control. Designed to evolve with your business — today, tomorrow, and as you scale beyond.
          </p>
          <div className="space-y-4 text-gray-700 leading-relaxed mb-10">
            {lines.map((line, i) => (
              <motion.p
                key={i}
                className="text-base sm:text-lg"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                {line}
              </motion.p>
            ))}
          </div>
          <Link to="/contact">
            <motion.span
              className="inline-flex items-center justify-center rounded-xl bg-primary-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-primary-500/25 hover:shadow-primary-500/35 transition-shadow"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              Book a Demo
            </motion.span>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  )
}
