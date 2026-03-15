import { SectionHeading } from '@/components/ui/SectionHeading'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'

const plans = [
  {
    name: 'Monthly',
    description: 'Pay month by month, cancel anytime.',
    cta: 'Contact for quotation',
  },
  {
    name: 'Yearly',
    description: 'Best value with one annual payment.',
    cta: 'Contact for quotation',
    popular: true,
  },
  {
    name: 'One-time license',
    description: 'Own your license with optional annual support.',
    cta: 'Contact for quotation',
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="section-padding bg-white border-b border-gray-100">
      <div className="container-narrow">
        <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-2">Pricing</p>
        <SectionHeading
          title="Simple, transparent pricing"
          subtitle="Choose a plan that fits your business. We’ll share a custom quote based on users and modules."
        />
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl border-2 bg-white p-6 lg:p-8 flex flex-col ${
                plan.popular ? 'border-primary-500 shadow-lg relative' : 'border-gray-200'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  Popular
                </span>
              )}
              <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
              <p className="text-gray-600 text-sm mb-6 flex-1">{plan.description}</p>
              <Link to="/contact">
                <Button
                  variant={plan.popular ? 'primary' : 'secondary'}
                  size="md"
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
