import { SectionHeading } from '@/components/ui/SectionHeading'

const features = [
  { title: 'Inventory Management', description: 'Track stock levels, reorder points, and movements across godowns in real time.' },
  { title: 'Purchase Management', description: 'Manage POs, supplier orders, and GRN with full audit trail.' },
  { title: 'Sales & Billing', description: 'Invoicing, quotations, and sales orders linked to inventory and accounts.' },
  { title: 'Production/Manufacturing', description: 'BOM, work orders, and production tracking for manufacturing units.' },
  { title: 'Job Work', description: 'Track material sent and received for job work with clear accountability.' },
  { title: 'POS Billing', description: 'Fast counter billing for retail with barcode support and daily reconciliation.' },
  { title: 'Barcode/QR Scanning', description: 'Scan to sell, receive, or move stock—faster and fewer errors.' },
  { title: 'Customer & Supplier Ledger', description: 'Outstanding balances, payment history, and ageing in one place.' },
  { title: 'Expense Tracking', description: 'Record and categorize expenses for accurate P&L and cost control.' },
  { title: 'Reports & Analytics', description: 'Stock, sales, profit, purchase, and custom reports for informed decisions.' },
]

function FeatureIcon() {
  return (
    <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center text-primary-600 shrink-0">
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    </div>
  )
}

export function Features() {
  return (
    <section id="features" className="section-padding bg-white">
      <div className="container-narrow">
        <SectionHeading
          title="Features & modules"
          subtitle="Everything you need to run operations, from inventory to accounts, in one place."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="flex gap-4 rounded-xl border border-gray-200 bg-white p-5 hover:border-primary-200 hover:shadow-md transition-all"
            >
              <FeatureIcon />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{f.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{f.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
