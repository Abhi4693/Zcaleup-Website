import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { ScrollReveal } from '@/components/ui/ScrollReveal'

const bullets = [
  'Engineered for businesses starting in a garage or scaling across the country.',
  'Finding their first customer or serving their millionth.',
  'Chasing a local dream or a global vision.',
  'Leaving their startup tag or managing a growing empire.',
]

export function FinalCTA() {
  return (
    <section id="contact" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_120%,rgba(255,255,255,0.08)_0%,transparent_50%)]" />
      <div className="container-narrow relative">
        <ScrollReveal>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white text-center mb-4">
            Truly, an ERP unlike any other
          </h2>
          <p className="text-primary-100 text-lg text-center max-w-2xl mx-auto mb-10">
            See how Zcaleup ERP brings your business vision to life. Designed to evolve with your operations today and tomorrow.
          </p>
          <ul className="max-w-2xl mx-auto space-y-3 mb-10 text-primary-100">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-white mt-2" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <div className="text-center">
            <Link to="/contact">
              <motion.span
                className="inline-block"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  size="lg"
                  className="!border-white !bg-white !text-primary-600 hover:!bg-green-500 hover:!border-green-500 hover:!text-white"
                >
                  Request a demo
                </Button>
              </motion.span>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
