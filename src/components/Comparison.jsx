import { motion } from 'framer-motion'
import Badge from './ui/Badge'
import { Check, X } from 'lucide-react'

const features = [
  { name: 'Customizable Checkout', apptics: true, others: false },
  { name: 'Auto Generate VIP Portals', apptics: true, others: false },
  { name: 'Chargeback Mitigation', apptics: true, others: false },
  { name: 'MID Management & Routing', apptics: true, others: false },
  { name: 'Multi-Currency Support', apptics: true, others: true },
  { name: 'Smart Salvage AI', apptics: true, others: false },
  { name: 'Fraud Prevention', apptics: true, others: true },
  { name: '24/7 Dedicated Support', apptics: true, others: false },
  { name: 'Start Selling Within 24h', apptics: true, others: false },
  { name: 'Unmatched Approval Rates', apptics: true, others: false },
  { name: 'Engineered For Scale', apptics: true, others: true },
]

const rowVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, delay: i * 0.05, ease: 'easeOut' },
  }),
}

export default function Comparison() {
  return (
    <section id="comparison" className="section-pad">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <Badge variant="green" className="mb-4">Apptics vs Others</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white tracking-tight mt-4">
            Why Apptics Beats Every{' '}
            <span className="gradient-text">Competitor</span>
          </h2>
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-white/10 overflow-hidden"
          style={{ background: 'rgba(255,255,255,0.02)' }}
        >
          {/* Table header */}
          <div className="grid grid-cols-3 border-b border-white/10">
            <div className="p-4 sm:p-5">
              <span className="text-sm font-display font-bold text-gray-400">Feature</span>
            </div>
            {/* Apptics header — highlighted */}
            <div className="p-4 sm:p-5 text-center relative"
              style={{ background: 'rgba(0,232,122,0.08)', borderLeft: '1px solid rgba(0,232,122,0.2)', borderRight: '1px solid rgba(0,232,122,0.2)' }}>
              <div className="absolute top-0 left-0 right-0 h-[2px]"
                style={{ background: 'linear-gradient(90deg, #00E87A, #00C8FF)' }} />
              <div className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 rounded bg-[#00E87A] flex items-center justify-center">
                  <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
                    <path d="M8 2L14 5.5V10.5L8 14L2 10.5V5.5L8 2Z" fill="#080810" />
                  </svg>
                </div>
                <span className="text-sm font-display font-bold text-[#00E87A]">Apptics</span>
              </div>
            </div>
            <div className="p-4 sm:p-5 text-center border-l border-white/8">
              <span className="text-sm font-display font-bold text-gray-400">Others</span>
            </div>
          </div>

          {/* Table rows */}
          {features.map((feature, i) => (
            <motion.div
              key={feature.name}
              custom={i}
              variants={rowVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              className={`grid grid-cols-3 border-b border-white/[0.05] last:border-b-0 transition-colors hover:bg-white/[0.02]`}
            >
              {/* Feature name */}
              <div className="p-3.5 sm:p-4 flex items-center">
                <span className="text-sm text-gray-300 font-body">{feature.name}</span>
              </div>

              {/* Apptics */}
              <div className="p-3.5 sm:p-4 flex items-center justify-center"
                style={{ background: 'rgba(0,232,122,0.04)', borderLeft: '1px solid rgba(0,232,122,0.15)', borderRight: '1px solid rgba(0,232,122,0.15)' }}>
                <div className="w-6 h-6 rounded-full bg-[#00E87A]/15 border border-[#00E87A]/30 flex items-center justify-center">
                  <Check size={13} className="text-[#00E87A]" strokeWidth={2.5} />
                </div>
              </div>

              {/* Others */}
              <div className="p-3.5 sm:p-4 flex items-center justify-center border-l border-white/8">
                {feature.others ? (
                  <div className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                    <Check size={13} className="text-gray-400" strokeWidth={2.5} />
                  </div>
                ) : (
                  <div className="w-6 h-6 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                    <X size={13} className="text-red-400" strokeWidth={2.5} />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-xs text-gray-600 mt-4 font-body"
        >
          *Comparison based on publicly available information from competing platforms.
        </motion.p>
      </div>
    </section>
  )
}
