import { motion } from 'framer-motion'
import { ScrollReveal } from '@/components/ui/ScrollReveal'

const blocks = [
  {
    title: 'Dedicated Customer Support',
    description:
      'From requirement mapping to go-live and beyond, our team ensures your ERP implementation is smooth and structured. We guide you through setup, data migration, training, and continuous optimization so your team can operate confidently from day one.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    title: 'Implementation & Ongoing Assistance',
    description:
      'Every business is different — Zcaleup adapts to your workflows. Our experts help configure, deploy, and scale the system according to your operational needs, ensuring faster adoption and measurable ROI.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
]

export function Support() {
  return (
    <section id="support" className="section-padding section-bg-alt scroll-mt-[72px]">
      <div className="container-narrow">
        <ScrollReveal className="text-center mb-12">
          <h2 className="heading-lg mb-3">Customer Support & Implementation</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Long-term partnership designed to ensure your success.
          </p>
        </ScrollReveal>
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {blocks.map((block, i) => (
            <ScrollReveal key={block.title} delay={i * 0.08}>
              <div className="flex gap-5">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center">
                  {block.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{block.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{block.description}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
      <div className="section-separator-soft" aria-hidden />
    </section>
  )
}
