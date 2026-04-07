import { motion } from 'framer-motion'

const integrations = [
  { name: 'Shopify', color: '#96BF48', letter: 'S' },
  { name: 'Klaviyo', color: '#F7C948', letter: 'K' },
  { name: 'ReCharge', color: '#E85D04', letter: 'R' },
  { name: 'Stripe', color: '#635BFF', letter: 'St' },
  { name: 'Postscript', color: '#FF5F6D', letter: 'P' },
  { name: 'Yotpo', color: '#00BFFF', letter: 'Y' },
  { name: 'Gorgias', color: '#8B5CF6', letter: 'G' },
  { name: 'Attentive', color: '#FF6B35', letter: 'A' },
  { name: 'Okendo', color: '#FF4F79', letter: 'O' },
  { name: 'LoyaltyLion', color: '#F59E0B', letter: 'L' },
  { name: 'Brevo', color: '#0EA5E9', letter: 'B' },
  { name: 'Omnisend', color: '#1CD3A2', letter: 'Om' },
]

function IntegrationPill({ name, color, letter }) {
  return (
    <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-sm mx-3 shrink-0 hover:border-white/20 transition-colors">
      <div
        className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold font-display"
        style={{ background: color, boxShadow: `0 0 12px ${color}40` }}
      >
        {letter}
      </div>
      <span className="text-sm text-gray-300 font-body font-medium whitespace-nowrap">{name}</span>
    </div>
  )
}

export default function IntegrationScroll() {
  const doubled = [...integrations, ...integrations]

  return (
    <section className="py-16 sm:py-20 overflow-hidden relative">
      {/* Top separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <p className="text-gray-500 text-sm font-body font-medium uppercase tracking-widest mb-2">Integrations</p>
        <h3 className="text-white text-xl sm:text-2xl font-display font-bold">
          Seamless Integration Across All Your Apps
        </h3>
      </motion.div>

      {/* Marquee track */}
      <div className="relative">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-40 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #080810, transparent)' }} />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-40 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #080810, transparent)' }} />

        <div
          className="flex items-center"
          style={{ animation: 'marquee 28s linear infinite', width: 'max-content' }}
        >
          {doubled.map((item, i) => (
            <IntegrationPill key={i} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}
