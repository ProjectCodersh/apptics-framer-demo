import { motion } from 'framer-motion'

export default function GlowCard({ children, className = '', glowOnHover = true, ...props }) {
  return (
    <motion.div
      whileHover={glowOnHover ? { scale: 1.02, borderColor: 'rgba(0,232,122,0.3)' } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`relative rounded-2xl border border-white/8 bg-white/[0.03] backdrop-blur-sm overflow-hidden ${className}`}
      style={{ borderColor: 'rgba(255,255,255,0.08)' }}
      {...props}
    >
      {/* Subtle inner highlight */}
      <div className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, transparent 60%)' }} />
      {children}
    </motion.div>
  )
}
