import { motion } from 'framer-motion'
import Button from './ui/Button'
import Badge from './ui/Badge'
import { Play, ArrowRight } from 'lucide-react'

const heroVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.2 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large green blob top-left */}
        <div
          className="absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(ellipse, #00E87A 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
        {/* Blue blob top-right */}
        <div
          className="absolute -top-20 right-0 w-[500px] h-[500px] rounded-full opacity-15"
          style={{
            background: 'radial-gradient(ellipse, #0066FF 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
        {/* Teal blob bottom-center */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-10"
          style={{
            background: 'radial-gradient(ellipse, #00C8FF 0%, transparent 70%)',
            filter: 'blur(100px)',
          }}
        />
        {/* Center subtle glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full opacity-8"
          style={{
            background: 'radial-gradient(ellipse, rgba(0,232,122,0.08) 0%, transparent 60%)',
            filter: 'blur(60px)',
          }}
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={heroVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6 sm:gap-8"
        >
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <Badge variant="green" className="px-4 py-1.5 text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00E87A] live-dot" />
              Built for Shopify
            </Badge>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl lg:text-[82px] font-display font-black text-white leading-[1.05] tracking-[-2px] max-w-4xl"
          >
            Turn Your{' '}
            <span className="relative">
              <span className="gradient-text">Shoppers</span>
            </span>{' '}
            Into{' '}
            <span className="relative">
              <span className="gradient-text">Subscribers</span>
              {/* Underline glow */}
              <span
                className="absolute -bottom-2 left-0 right-0 h-[3px] rounded-full"
                style={{ background: 'linear-gradient(90deg, #00E87A, #00C8FF)' }}
              />
            </span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={itemVariants}
            className="text-gray-400 text-base sm:text-lg lg:text-xl max-w-2xl leading-relaxed font-body"
          >
            From setup to scale: everything you need to grow subscriptions on autopilot.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4"
          >
            <Button size="lg" variant="primary" className="gap-2 min-w-[180px]">
              Request a Demo
              <ArrowRight size={16} />
            </Button>
            <Button size="lg" variant="ghost" className="gap-2 min-w-[160px]">
              <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center bg-white/5">
                <Play size={12} fill="white" />
              </div>
              Watch Demo
            </Button>
          </motion.div>

          {/* Social proof */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-6 pt-4"
          >
            <div className="flex -space-x-2">
              {[
                ['#FF6B6B', 'M'],
                ['#4ECDC4', 'S'],
                ['#45B7D1', 'L'],
                ['#96CEB4', 'A'],
                ['#FFEAA7', 'J'],
              ].map(([color, initial], i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-[#080810] flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: color }}
                >
                  {initial}
                </div>
              ))}
            </div>
            <div className="text-left">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-3.5 h-3.5 fill-[#00E87A]" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-xs text-gray-500 font-body mt-0.5">Trusted by 500+ 8-figure brands</p>
            </div>
          </motion.div>

          {/* Hero visual — animated dashboard mock */}
          <motion.div
            variants={itemVariants}
            className="relative mt-6 w-full max-w-3xl"
          >
            <div
              className="relative rounded-2xl border border-white/10 overflow-hidden"
              style={{ background: 'rgba(10,10,20,0.9)', backdropFilter: 'blur(20px)' }}
            >
              {/* Browser chrome */}
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/8">
                <span className="w-3 h-3 rounded-full bg-red-500/60" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <span className="w-3 h-3 rounded-full bg-green-500/60" />
                <div className="flex-1 mx-4 bg-white/5 rounded-full py-1 px-3 text-xs text-gray-500 text-left">
                  app.apptics.ai/dashboard
                </div>
              </div>
              {/* Dashboard content */}
              <div className="p-4 sm:p-6">
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {[
                    { label: 'MRR', value: '$84,320', change: '+18%', color: '#00E87A' },
                    { label: 'Active Subs', value: '2,847', change: '+12%', color: '#00C8FF' },
                    { label: 'AOV', value: '$127.50', change: '+23%', color: '#A78BFA' },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl p-3 border border-white/8"
                      style={{ background: 'rgba(255,255,255,0.03)' }}
                    >
                      <div className="text-xs text-gray-500 mb-1 font-body">{stat.label}</div>
                      <div className="text-lg sm:text-xl font-display font-bold text-white">{stat.value}</div>
                      <div className="text-xs font-semibold mt-1" style={{ color: stat.color }}>{stat.change}</div>
                    </div>
                  ))}
                </div>
                {/* Mini bar chart */}
                <div className="rounded-xl p-4 border border-white/8" style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <div className="flex items-end justify-between gap-2 h-20">
                    {[40, 55, 45, 70, 60, 85, 75, 90, 80, 100, 88, 95].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ delay: 0.8 + i * 0.05, duration: 0.4, ease: 'easeOut' }}
                        style={{
                          height: `${h}%`,
                          background: i === 10 || i === 11
                            ? 'linear-gradient(180deg, #00E87A, #00C068)'
                            : 'rgba(255,255,255,0.1)',
                          transformOrigin: 'bottom',
                        }}
                        className="flex-1 rounded-sm"
                      />
                    ))}
                  </div>
                  <div className="flex justify-between mt-2">
                    {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m) => (
                      <span key={m} className="text-[10px] text-gray-600 flex-1 text-center font-body">{m}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* Glow under dashboard */}
            <div
              className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-20 rounded-full opacity-30"
              style={{
                background: 'radial-gradient(ellipse, #00E87A 0%, transparent 70%)',
                filter: 'blur(30px)',
              }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
