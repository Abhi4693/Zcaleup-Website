import { SectionHeading } from '@/components/ui/SectionHeading'

const benefits = [
  { title: 'Reduce stock errors', description: 'Real-time inventory so physical and system stock align.' },
  { title: 'Know daily profit', description: 'See margin and profit per sale and per period at a glance.' },
  { title: 'Faster billing', description: 'Quick invoices and POS billing with fewer manual steps.' },
  { title: 'Purchase control', description: 'Clear POs, GRN, and supplier tracking so nothing is missed.' },
  { title: 'Staff tracking', description: 'Know who did what and track task completion.' },
  { title: 'Multi-branch visibility', description: 'Single view of stock and sales across locations.' },
  { title: 'Mobile access', description: 'Check reports and approve on the go from your phone.' },
]

export function Benefits() {
  return (
    <section id="benefits" className="section-padding bg-gray-50">
      <div className="container-narrow">
        <SectionHeading
          title="Benefits you get"
          subtitle="Outcomes that matter for day-to-day operations and growth."
        />
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {benefits.map((b) => (
            <li
              key={b.title}
              className="flex gap-3 rounded-lg border border-gray-200 bg-white p-4 items-start"
            >
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center mt-0.5">
                <svg className="w-3.5 h-3.5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </span>
              <div>
                <h3 className="font-semibold text-gray-900">{b.title}</h3>
                <p className="text-sm text-gray-600 mt-0.5">{b.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
