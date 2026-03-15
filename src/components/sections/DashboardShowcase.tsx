import { motion } from 'framer-motion'

const modules = [
  { name: 'Sales', color: 'bg-primary-500', left: '8%', top: '28%' },
  { name: 'Purchase', color: 'bg-violet-500', left: '28%', top: '28%' },
  { name: 'Production', color: 'bg-amber-500', left: '48%', top: '28%' },
  { name: 'Inventory', color: 'bg-emerald-500', left: '68%', top: '28%' },
  { name: 'Finance', color: 'bg-cyan-500', left: '88%', top: '28%' },
]

export function DashboardShowcase() {
  return (
    <section className="section-padding bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      <div className="container-narrow">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-3">Dashboard</p>
          <h2 className="heading-lg mb-4">One command center for your business</h2>
          <p className="text-gray-600 text-lg">
            Real-time KPIs, charts, and module access in a single view. Replace spreadsheets with a live dashboard.
          </p>
        </motion.div>

        <motion.div
          className="relative max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          {/* Dashboard frame - premium SaaS style */}
          <div className="rounded-2xl border border-gray-200/80 bg-white/95 backdrop-blur-sm shadow-2xl shadow-gray-200/60 overflow-hidden">
            {/* Browser-style header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-slate-100/80 border-b border-gray-200/80">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-400/80" />
                <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="w-64 h-5 rounded-md bg-white border border-gray-200 text-[10px] text-gray-400 flex items-center px-3">
                  app.zcaleup.com/dashboard
                </div>
              </div>
            </div>
            <div className="flex min-h-[380px]">
              {/* Sidebar */}
              <div className="w-16 bg-slate-900 flex flex-col items-center py-4 gap-3">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="w-9 h-9 rounded-lg bg-slate-700/80" />
                ))}
              </div>
              {/* Main */}
              <div className="flex-1 p-5">
                <div className="h-7 w-56 rounded-lg bg-slate-200/80 mb-5" />
                <div className="grid grid-cols-4 gap-4 mb-5">
                  {[
                    { label: 'Revenue', val: '₹18.2L', trend: '+12%' },
                    { label: 'Orders', val: '2,841', trend: '+8%' },
                    { label: 'Stock value', val: '₹9.4L', trend: '98%' },
                    { label: 'Pending', val: '156', trend: '' },
                  ].map((k, i) => (
                    <div
                      key={k.label}
                      className="rounded-xl bg-gradient-to-br from-slate-50 to-slate-100/80 border border-slate-200/60 p-4"
                    >
                      <p className="text-[10px] text-slate-500 uppercase tracking-wider">{k.label}</p>
                      <p className="text-lg font-bold text-slate-800">{k.val}</p>
                      {k.trend && <p className="text-xs text-emerald-600">{k.trend}</p>}
                    </div>
                  ))}
                </div>
                <div className="flex gap-4">
                  <div className="flex-1 h-44 rounded-xl bg-slate-100/80 border border-slate-200/60 flex items-end justify-around p-3">
                    {[35, 60, 45, 75, 55, 85, 65, 90].map((h, i) => (
                      <motion.div
                        key={i}
                        className="w-6 rounded-t bg-primary-500/70"
                        initial={{ height: 0 }}
                        whileInView={{ height: `${h}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 + i * 0.05 }}
                      />
                    ))}
                  </div>
                  <div className="w-32 rounded-xl bg-slate-100/80 border border-slate-200/60 p-3 flex flex-col justify-end gap-2">
                    {[70, 85, 60, 90].map((w, i) => (
                      <div key={i} className="h-2 rounded-full bg-primary-400/60" style={{ width: `${w}%` }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Animated module highlights - row below dashboard */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-6">
            {modules.map((m, i) => (
              <motion.div
                key={m.name}
                className="flex items-center gap-2"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
              >
                <span className={`w-2.5 h-2.5 rounded-full ${m.color} shadow-md`} />
                <span className="text-sm font-semibold text-gray-700">
                  {m.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
