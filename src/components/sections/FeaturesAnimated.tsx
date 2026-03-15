import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const features = [
  {
    title: 'Inventory & stock',
    description: 'Real-time levels, reorder points, and multi-godown tracking.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    gradient: 'from-emerald-500/10 to-teal-500/10',
    borderHover: 'group-hover:border-emerald-300',
    glow: 'group-hover:shadow-emerald-500/10',
  },
  {
    title: 'Sales & billing',
    description: 'Invoicing, quotations, and orders linked to inventory and accounts.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    gradient: 'from-primary-500/10 to-blue-500/10',
    borderHover: 'group-hover:border-primary-300',
    glow: 'group-hover:shadow-primary-500/10',
  },
  {
    title: 'Purchase & procurement',
    description: 'POs, GRN, and supplier tracking with full audit trail.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    ),
    gradient: 'from-violet-500/10 to-purple-500/10',
    borderHover: 'group-hover:border-violet-300',
    glow: 'group-hover:shadow-violet-500/10',
  },
  {
    title: 'Production & manufacturing',
    description: 'BOM, work orders, and production tracking for shop floors.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    gradient: 'from-amber-500/10 to-orange-500/10',
    borderHover: 'group-hover:border-amber-300',
    glow: 'group-hover:shadow-amber-500/10',
  },
  {
    title: 'Finance & accounts',
    description: 'Ledgers, P&L, and financial closure in one place.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    gradient: 'from-cyan-500/10 to-sky-500/10',
    borderHover: 'group-hover:border-cyan-300',
    glow: 'group-hover:shadow-cyan-500/10',
  },
  {
    title: 'Reports & analytics',
    description: 'Stock, sales, profit, and custom reports for decisions.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    gradient: 'from-indigo-500/10 to-blue-500/10',
    borderHover: 'group-hover:border-indigo-300',
    glow: 'group-hover:shadow-indigo-500/10',
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
}

export function FeaturesAnimated() {
  return (
    <section id="features" className="section-padding bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/50 to-transparent pointer-events-none" />
      <div className="container-narrow relative">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-3">Features</p>
          <h2 className="heading-lg mb-4">Everything you need to run operations</h2>
          <p className="text-gray-600 text-lg">
            From inventory to finance—one platform, real-time control, and fewer errors.
          </p>
        </motion.div>
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {features.map((f) => (
            <motion.div key={f.title} variants={item}>
              <Link
                to="/contact"
                className={`group block rounded-2xl border border-gray-200 bg-gradient-to-br ${f.gradient} p-6 transition-all duration-300 hover:shadow-xl ${f.glow} ${f.borderHover}`}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/80 border border-gray-200/80 flex items-center justify-center text-primary-600 group-hover:scale-110 transition-transform">
                    {f.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1 group-hover:text-primary-700 transition-colors">
                      {f.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{f.description}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
