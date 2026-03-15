import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ScrollReveal } from '@/components/ui/ScrollReveal'

const cards = [
  {
    title: 'ERP for Manufacturing',
    description:
      'Grow your operations from workshop to multi-unit production while maintaining standards and real-time visibility. BOM, work orders, production tracking, and job work — built for Indian manufacturing.',
    cta: 'Explore Manufacturing ERP',
    link: '/contact',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 019 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    title: 'ERP for Retail',
    description:
      'From a single store to multi-branch operations with POS, billing, and stock in sync. Fast counter billing, barcode support, and daily reconciliation for retail and distribution.',
    cta: 'Explore Retail ERP',
    link: '/contact',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
  },
  {
    title: 'ERP for Travel & Expense Management',
    description:
      'Manage employee travel requests, fund allocations, approvals, and reimbursements from a single platform. Give finance and HR teams complete visibility into expenses while eliminating manual claims and paperwork.',
    cta: 'Explore Travel ERP',
    link: '/contact',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0h.5a2.5 2.5 0 002.5-2.5V3.935M12 12a3 3 0 100 6 3 3 0 000-6z" />
      </svg>
    ),
  },
  {
    title: 'ERP for Construction Project Management',
    description:
      'Plan, track, and control construction projects with real-time visibility into budgets, materials, and site progress. Coordinate teams, monitor costs, and keep projects on schedule using one connected system.',
    cta: 'Explore Construction ERP',
    link: '/contact',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
]

export function IndustrySolutions() {
  return (
    <section id="industries" className="section-padding section-bg-base scroll-mt-[72px]">
      <div className="container-narrow">
        <ScrollReveal className="text-center mb-12">
          <h2 className="heading-lg mb-3">Industry-Specific ERP Solutions</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Purpose-built systems designed for specialized business operations.
          </p>
        </ScrollReveal>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {cards.map((card, i) => (
            <ScrollReveal key={card.title} delay={i * 0.1}>
              <Link to={card.link}>
                <motion.div
                  className="group rounded-2xl border border-gray-200 bg-white p-6 lg:p-8 shadow-sm hover:shadow-xl hover:border-primary-100 transition-all h-full flex flex-col"
                  whileHover={{ y: -6 }}
                >
                  <div className="w-14 h-14 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-5">
                    {card.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed flex-1 mb-6">
                    {card.description}
                  </p>
                  <span className="inline-flex items-center text-sm font-semibold text-primary-600">
                    {card.cta}
                    <svg className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
