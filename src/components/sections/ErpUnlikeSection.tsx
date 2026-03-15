import { motion } from 'framer-motion'
import { ScrollReveal } from '@/components/ui/ScrollReveal'

const cards = [
  {
    title: 'Enterprise sophistication. For everyone.',
    description:
      'Zcaleup ERP supports all kinds of businesses—whether you’re running a single unit or scaling across locations, serving your first customers or growing fast. Built for Indian manufacturers, distributors, and retailers.',
  },
  {
    title: 'Futuristic. Easy to learn.',
    description:
      'Minimal learning curve. Clear, consistent interface. Everything that’s not associated with ERPs traditionally—complex and hard to master—is what we’ve simplified. Get your team productive quickly.',
  },
  {
    title: 'Intelligence. Truly contextual.',
    description:
      'Real-time visibility across purchase, inventory, production, sales, and accounts. Reports and insights that match how you work. Make decisions based on live data, not last week’s printouts.',
  },
]

export function ErpUnlikeSection() {
  return (
    <section className="section-padding bg-gray-50 border-b border-gray-100">
      <div className="container-narrow">
        <ScrollReveal className="text-center mb-12">
          <h2 className="heading-lg mb-4">An ERP unlike any other</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Enterprise-grade capabilities, designed for every stage of your business.
          </p>
        </ScrollReveal>
        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <ScrollReveal key={card.title} delay={i * 0.1}>
              <motion.div
                className="rounded-2xl border border-gray-200 bg-white p-6 lg:p-8 shadow-sm hover:shadow-lg hover:border-primary-100 transition-all h-full"
                whileHover={{ y: -4 }}
              >
                <h3 className="text-lg font-bold text-gray-900 mb-3">{card.title}</h3>
                <p className="text-gray-600 leading-relaxed">{card.description}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
