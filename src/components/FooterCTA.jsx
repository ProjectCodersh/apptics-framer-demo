import { motion } from 'framer-motion'
import Badge from './ui/Badge'
import Button from './ui/Button'

const icons = [
  { emoji: '🛍️', label: 'Shopify' },
  { emoji: '📊', label: 'Analytics' },
  { emoji: '💳', label: 'Payments' },
  { emoji: '🔄', label: 'Recurring' },
  { emoji: '🔒', label: 'Secure' },
]

export default function FooterCTA() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(0,232,122,0.12) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(0,232,122,0.3), transparent)' }}
        />
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
        {/* Center bloom */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px]"
          style={{
            background: 'radial-gradient(ellipse, rgba(0,232,122,0.15) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-6"
        >
          <Badge variant="green">Built For Shopify</Badge>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight leading-tight">
            Unlock the Power of{' '}
            <span className="gradient-text">Apptics Subscriptions</span>
          </h2>

          <p className="text-gray-400 font-body text-base sm:text-lg max-w-xl">
            Apptics is your trusted partner for seamless e-commerce payouts, recurring revenue, and subscription growth at scale.
          </p>

          {/* Icon badges */}
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap justify-center">
            {icons.map((icon, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm"
              >
                <span className="text-base">{icon.emoji}</span>
                <span className="text-xs text-gray-400 font-body">{icon.label}</span>
              </motion.div>
            ))}
          </div>

          <Button size="lg" variant="primary" className="mt-2 px-10">
            Request a Demo
          </Button>

          <p className="text-xs text-gray-600 font-body">
            Join 500+ brands · Setup within 24 hours · No long-term contracts
          </p>
        </motion.div>
      </div>
    </section>
  )
}
