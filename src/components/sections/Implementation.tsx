import { SectionHeading } from '@/components/ui/SectionHeading'

const steps = [
  {
    step: 1,
    title: 'Business study',
    description: 'We understand your processes, pain points, and goals to design the right setup.',
  },
  {
    step: 2,
    title: 'Setup & configuration',
    description: 'ERP is configured to your workflows, masters, and reporting needs.',
  },
  {
    step: 3,
    title: 'Staff training',
    description: 'Your team is trained on day-to-day use so adoption is smooth.',
  },
  {
    step: 4,
    title: 'Go live',
    description: 'We support you through cutover and early go-live so you start with confidence.',
  },
]

export function Implementation() {
  return (
    <section id="implementation" className="section-padding bg-gray-50">
      <div className="container-narrow">
        <SectionHeading
          title="How implementation works"
          subtitle="Structured rollout with support at every step. Typical implementation is completed in approximately 90 days."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s) => (
            <div key={s.step} className="relative">
              <div className="rounded-xl border border-gray-200 bg-white p-6 h-full shadow-sm">
                <div className="w-10 h-10 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold text-lg mb-4">
                  {s.step}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{s.description}</p>
              </div>
              {s.step < steps.length && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary-200 -translate-y-1/2" aria-hidden />
              )}
            </div>
          ))}
        </div>
        <p className="text-center text-gray-500 text-sm mt-8">
          Approx. 90 days from kick-off to go-live, depending on scope and data migration.
        </p>
      </div>
    </section>
  )
}
