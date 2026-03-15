import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ScrollReveal } from '@/components/ui/ScrollReveal'

const solutions = [
  {
    title: 'Core financials & accounts',
    description:
      'Consolidate financial operations from ledger to banking, tax, and reporting. Achieve accurate closure with seamless budget control and customer-supplier ledgers.',
    link: '/contact',
  },
  {
    title: 'Supply chain & inventory',
    description:
      'Real-time inventory across godowns, reorder points, and stock movements. From procurement to production—ensure on-time delivery and control over every unit.',
    link: '/contact',
  },
  {
    title: 'Sales & billing',
    description:
      'Invoicing, quotations, and sales orders linked to inventory and accounts. Automate the flow from quote to payment and get complete visibility.',
    link: '/contact',
  },
  {
    title: 'Production & manufacturing',
    description:
      'BOM, work orders, and production tracking for manufacturing units. Job work tracking with clear accountability. Built for Indian shop floors.',
    link: '/contact',
  },
  {
    title: 'Retail & POS',
    description:
      'Fast counter billing, barcode/QR scanning, and daily reconciliation. Multi-branch operations and inventory in sync across stores.',
    link: '/contact',
  },
  {
    title: 'Reports & analytics',
    description:
      'Stock, sales, profit, purchase, and custom reports for informed decisions. Know your daily profit and margin at a glance.',
    link: '/contact',
  },
]

export function SolutionsSection() {
  return (
    <section id="solutions" className="section-padding section-bg-alt scroll-mt-[72px]">
      <div className="container-narrow">
        <ScrollReveal>
          <h2 className="heading-lg mb-3">Solutions</h2>
          <p className="text-gray-600 text-lg max-w-2xl">Everything your business needs — in one unified platform.</p>
        </ScrollReveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-10">
          {solutions.map((s, i) => (
            <ScrollReveal key={s.title} delay={i * 0.06}>
              <Link to={s.link}>
                <motion.div
                  className="group rounded-2xl border border-gray-200 bg-white p-6 lg:p-8 shadow-sm hover:shadow-lg hover:border-primary-200 transition-all text-left block h-full"
                  whileHover={{ y: -4 }}
                >
              <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                {s.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{s.description}</p>
              <span className="inline-flex items-center text-sm font-semibold text-primary-600">
                Explore
                <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
                </motion.div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
      <div className="section-separator-soft" aria-hidden />
    </section>
  )
}
