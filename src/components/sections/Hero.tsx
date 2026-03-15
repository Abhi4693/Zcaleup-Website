import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'

const floatingCards = [
  { label: 'Sales', value: '₹18.2L', sub: 'This month', color: 'from-primary-500/90 to-primary-700/90' },
  { label: 'Purchase', value: '142', sub: 'Open POs', color: 'from-violet-500/90 to-purple-600/90' },
  { label: 'Inventory', value: '98%', sub: 'Accuracy', color: 'from-emerald-500/90 to-teal-600/90' },
]

const bulletPoints = [
  'Centralize operations across departments',
  'Automate routine workflows and approvals',
  'Monitor performance with real-time dashboards',
]

export function Hero() {
  const { scrollY } = useScroll()
  const dashboardY = useTransform(scrollY, [0, 400], [0, 60])
  const dashboardOpacity = useTransform(scrollY, [0, 200], [1, 0.65])

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center overflow-hidden scroll-mt-[72px]">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-primary-50/30" />
      {/* Very light grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-80" aria-hidden />
      {/* Slow-moving blurred gradient circles */}
      <motion.div
        className="absolute rounded-full bg-gradient-to-br from-primary-400/20 to-violet-400/15 blur-3xl pointer-events-none"
        style={{ width: 'min(80vw, 480px)', height: 'min(80vw, 480px)', left: '5%', top: '20%' }}
        animate={{ x: [0, 24, 0], y: [0, -18, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute rounded-full bg-gradient-to-br from-violet-400/15 to-primary-400/10 blur-3xl pointer-events-none"
        style={{ width: 'min(60vw, 360px)', height: 'min(60vw, 360px)', right: '10%', bottom: '15%' }}
        animate={{ x: [0, -20, 0], y: [0, 16, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute rounded-full bg-gradient-to-br from-primary-300/12 to-violet-300/10 blur-3xl pointer-events-none"
        style={{ width: 'min(50vw, 280px)', height: 'min(50vw, 280px)', right: '30%', top: '50%' }}
        animate={{ x: [0, 12, 0], y: [0, 20, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Soft ambient gradient (existing) */}
      <motion.div
        className="absolute inset-0 opacity-40"
        animate={{
          background: [
            'radial-gradient(ellipse 70% 60% at 75% 35%, rgba(59, 130, 246, 0.12) 0%, transparent 55%)',
            'radial-gradient(ellipse 70% 60% at 75% 35%, rgba(99, 102, 241, 0.15) 0%, transparent 55%)',
            'radial-gradient(ellipse 70% 60% at 75% 35%, rgba(59, 130, 246, 0.12) 0%, transparent 55%)',
          ],
        }}
        transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_70%_at_15%_85%,rgba(59,130,246,0.06)_0%,transparent_50%)]" />

      <div className="container-narrow section-padding relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="max-w-xl">
          <motion.p
            className="text-primary-600 font-semibold text-xs uppercase tracking-[0.2em] mb-5"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            A Modern ERP Platform for Growing Businesses
          </motion.p>
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-[2.75rem] xl:text-6xl font-bold tracking-tight text-gray-900 mb-6 leading-[1.12]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            Run Your Entire Business From One{' '}
            <span className="bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent">
              Intelligent System
            </span>
          </motion.h1>
          <motion.ul
            className="space-y-3 mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
          >
            {bulletPoints.map((line) => (
              <li key={line} className="flex items-center gap-3 text-gray-600 text-base sm:text-lg">
                <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary-500" />
                {line}
              </li>
            ))}
          </motion.ul>
          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
          >
            <Link to="/contact">
              <motion.span
                className="inline-flex items-center justify-center rounded-xl bg-primary-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary-500/25 hover:shadow-primary-500/35 transition-shadow"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                Start Free Demo
              </motion.span>
            </Link>
            <Link to="/contact">
              <motion.span
                className="inline-flex items-center justify-center rounded-xl border-2 border-gray-300 bg-white/90 backdrop-blur-sm px-7 py-3.5 text-base font-semibold text-gray-800 hover:border-primary-400 hover:bg-primary-50/50 transition-colors"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                Book a Consultation
              </motion.span>
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="relative hidden lg:block"
          style={{ y: dashboardY, opacity: dashboardOpacity }}
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {/* Soft blue-to-violet glow behind dashboard */}
          <div
            className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary-400/25 via-violet-400/20 to-primary-500/15 blur-2xl -z-10"
            aria-hidden
          />
          <div className="relative rounded-2xl border border-gray-200/80 bg-white/95 backdrop-blur-xl shadow-2xl shadow-gray-200/50 overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-14 bg-slate-900 flex flex-col items-center py-4 gap-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="w-8 h-8 rounded-lg bg-slate-700/80" />
              ))}
            </div>
            <div className="ml-14 p-4 min-h-[300px]">
              <div className="h-7 w-44 rounded-lg bg-slate-200/80 mb-4" />
              <div className="grid grid-cols-4 gap-2.5 mb-4">
                {['Revenue', 'Orders', 'Stock', 'Pending'].map((t, i) => (
                  <div key={t} className="h-16 rounded-xl bg-gradient-to-br from-slate-100 to-slate-50 border border-slate-200/60 flex flex-col justify-center px-2.5">
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider">{t}</span>
                    <span className="text-sm font-bold text-slate-800">{i === 0 ? '₹12.4L' : i === 1 ? '1,248' : i === 2 ? '98%' : '42'}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-2.5">
                <div className="flex-1 h-32 rounded-xl bg-slate-100/80 border border-slate-200/60 flex items-end p-2">
                  {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                    <div key={i} className="flex-1 rounded-t bg-primary-500/70 min-w-[6px]" style={{ height: `${h}%` }} />
                  ))}
                </div>
                <div className="w-20 rounded-xl bg-slate-100/80 border border-slate-200/60 flex flex-col justify-end p-2 gap-1">
                  {[60, 80, 45, 90].map((h, i) => (
                    <div key={i} className="h-1.5 rounded-full bg-primary-400/60" style={{ width: `${h}%` }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
          {floatingCards.map((card, i) => (
            <motion.div
              key={card.label}
              className={`absolute rounded-xl bg-gradient-to-br ${card.color} text-white p-3 shadow-lg backdrop-blur-sm border border-white/20`}
              style={{
                right: i === 0 ? -16 : i === 1 ? 36 : -8,
                bottom: i === 0 ? 72 : i === 1 ? 16 : 120,
                width: '112px',
              }}
              initial={{ opacity: 0, scale: 0.85, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.12 }}
              whileHover={{ scale: 1.05, y: -2 }}
            >
              <p className="text-[10px] uppercase tracking-wider opacity-90">{card.label}</p>
              <p className="text-base font-bold leading-tight">{card.value}</p>
              <p className="text-[10px] opacity-80">{card.sub}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
      <div className="section-separator-soft" aria-hidden />
    </section>
  )
}
