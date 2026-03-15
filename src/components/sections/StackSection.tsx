const stackItems = [
  {
    title: 'Full-stack infrastructure',
    subtitle: 'First-of-its-kind for your business',
    description:
      'Zcaleup ERP is built to be frictionless—removing the layers of complexity that define legacy ERP. One integrated platform eliminates disconnected tools, fragmented data, and siloed applications.',
    bullets: [
      'Fully-featured trial, no contract mandates',
      'Platform that scales with you',
      'Transparent training and setup',
      'Cloud infrastructure you can rely on',
    ],
  },
  {
    title: 'Connect business functions across operations',
    description:
      'Whether you’re outgrowing spreadsheets or tired of juggling multiple apps, Zcaleup ERP brings purchase, inventory, production, sales, and accounts into one platform. Solve order-to-cash, procure-to-pay, and day-to-day operations end to end.',
  },
  {
    title: 'Extend for every kind of business',
    description:
      'Every business has its own shape—Zcaleup ERP adapts. From single-unit to multi-branch, manufacturing to retail to distribution, the same platform configures to your workflows so your team can focus on what matters.',
  },
  {
    title: 'Ironclad security. Built for India.',
    description:
      'Your data stays yours. Cloud infrastructure with role-based access, audit trails, and practices aligned to how Indian businesses operate. Fast performance and predictable reliability.',
    bullets: [
      'Secure cloud infrastructure',
      'Fast, resilient performance',
      'Compliant with relevant standards',
    ],
  },
]

export function StackSection() {
  return (
    <section className="section-padding bg-gray-50 border-b border-gray-100">
      <div className="container-narrow">
        <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-2">The ERP stack</p>
        <h2 className="heading-lg mb-12">Full-stack infrastructure. First-of-its-kind.</h2>
        <div className="space-y-16 lg:space-y-20">
          {stackItems.map((item, i) => (
            <div key={item.title} className="max-w-3xl">
              {item.subtitle && (
                <p className="text-sm font-medium text-primary-600 uppercase tracking-wider mb-2">{item.subtitle}</p>
              )}
              <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-6">{item.description}</p>
              {item.bullets && (
                <ul className="space-y-2">
                  {item.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-3 text-gray-700">
                      <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary-500" />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
