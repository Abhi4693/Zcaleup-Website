import { SectionHeading } from '@/components/ui/SectionHeading'

const modules = [
  { name: 'Purchase', color: 'bg-blue-500' },
  { name: 'Inventory', color: 'bg-indigo-500' },
  { name: 'Production', color: 'bg-violet-500' },
  { name: 'Sales', color: 'bg-purple-500' },
  { name: 'Accounts', color: 'bg-primary-600' },
]

export function Solution() {
  return (
    <section id="solution" className="section-padding bg-gray-50">
      <div className="container-narrow">
        <SectionHeading
          title="One system that connects everything"
          subtitle="Zcaleup ERP brings purchase, inventory, production, sales, and accounts into a single platform—so data flows in real time and you stay in control."
        />
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-10">
          {modules.map((m, i) => (
            <div
              key={m.name}
              className={`${m.color} text-white px-5 py-2.5 rounded-lg font-medium text-sm sm:text-base shadow-md`}
            >
              {m.name}
            </div>
          ))}
        </div>
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-gray-600 leading-relaxed">
            No more switching between Excel files or separate software. Update once, and your stock levels,
            orders, production status, and financials stay in sync. Make decisions based on live data, not last week’s printouts.
          </p>
        </div>
      </div>
    </section>
  )
}
