export default function Badge({ children, variant = 'green', className = '' }) {
  const variants = {
    green: 'border border-[#00E87A]/40 text-[#00E87A] bg-[#00E87A]/10',
    white: 'border border-white/20 text-white/70 bg-white/5',
    dark: 'border border-white/10 text-gray-400 bg-white/5',
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase font-body ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
