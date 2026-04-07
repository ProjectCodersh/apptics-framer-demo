import { motion } from 'framer-motion'

export default function Button({ children, variant = 'primary', size = 'md', className = '', ...props }) {
  const base = 'inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-200 cursor-pointer select-none font-body'

  const variants = {
    primary: 'bg-[#00E87A] text-[#080810] hover:bg-[#00C068] shadow-glow hover:shadow-glow-sm',
    ghost: 'bg-transparent text-white border border-white/20 hover:border-white/40 hover:bg-white/5',
    outline: 'bg-transparent text-[#00E87A] border border-[#00E87A]/40 hover:border-[#00E87A] hover:bg-[#00E87A]/10',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  }

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}
