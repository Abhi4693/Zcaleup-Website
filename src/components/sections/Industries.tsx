import { SectionHeading } from '@/components/ui/SectionHeading'
import { Link } from 'react-router-dom'

const industries = [
  {
    name: 'ERP for Manufacturing',
    tagline: 'Planning · Production · Cost accuracy',
    description: 'Grow your operations from workshop to multi-unit production while maintaining standards and real-time visibility.',
    to: '/contact',
  },
  {
    name: 'ERP for Retail',
    tagline: 'Inventory · Fast sales · Pricing control',
    description: 'From a single store to multi-branch operations with POS, billing, and stock in sync.',
    to: '/contact',
  },
  {
    name: 'ERP for Distribution',
    tagline: 'Order fulfillment · Logistics · Cost accuracy',
    description: 'Serve more customers by automating distribution across your network and entering new markets with less friction.',
    to: '/contact',
  },
  {
    name: 'ERP for Traders & Wholesale',
    tagline: 'Buy-sell · Margin · Ledger',
    description: 'Manage bulk orders, multi-location stock, and dealer relationships from one platform.',
    to: '/contact',
  },
]

export function Industries() {
  return (
    <section id="industries" className="section-padding bg-white border-b border-gray-100">
      <div className="container-narrow">
        <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-2">Verticals</p>
        <SectionHeading
          title="Drive growth with an ERP perfected for your industry"
          subtitle="Built for the way Indian manufacturers, distributors, and retailers operate."
          centered={true}
        />
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mt-8">
          {industries.map((ind) => (
            <Link
              key={ind.name}
              to={ind.to}
              className="group rounded-2xl border border-gray-200 bg-white p-6 lg:p-8 shadow-sm hover:shadow-lg hover:border-primary-200 transition-all block text-left"
            >
              <p className="text-xs font-medium text-primary-600 uppercase tracking-wider mb-2">{ind.tagline}</p>
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                {ind.name}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">{ind.description}</p>
              <span className="inline-flex items-center text-sm font-semibold text-primary-600 mt-4">
                Learn more
                <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
