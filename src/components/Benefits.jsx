import { motion } from 'framer-motion'
import Badge from './ui/Badge'
import GlowCard from './ui/GlowCard'
import Button from './ui/Button'
import { CheckCircle, TrendingUp, Zap, RefreshCw, ShieldCheck } from 'lucide-react'

// MRR Dashboard mock
function MRRDashboard() {
  return (
    <div className="p-5 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500 font-body">Monthly Recurring Revenue</span>
        <span className="flex items-center gap-1 text-xs text-[#00E87A] font-bold font-body">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00E87A] live-dot" />
          Live
        </span>
      </div>
      <div className="text-3xl font-display font-black text-white">$84,320</div>
      <div className="text-xs text-[#00E87A] font-body font-semibold">↑ +18.4% this month</div>

      <div className="space-y-2 pt-2">
        {[
          { label: 'New Subscribers', value: '+247', color: '#00E87A' },
          { label: 'Renewals', value: '1,847', color: '#00C8FF' },
          { label: 'Churn Rate', value: '1.2%', color: '#A78BFA' },
        ].map((item) => (
          <div key={item.label} className="flex items-center justify-between p-2 rounded-lg bg-white/[0.03] border border-white/8">
            <span className="text-xs text-gray-400 font-body">{item.label}</span>
            <span className="text-xs font-bold font-display" style={{ color: item.color }}>{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// AOV Bar chart mock
function AOVMock() {
  const bars = [65, 75, 70, 90, 85, 100]
  return (
    <div className="p-5">
      <div className="text-xs text-gray-500 font-body mb-1">Average Order Value</div>
      <div className="text-2xl font-display font-black text-white mb-1">$127.50</div>
      <div className="text-xs text-[#00E87A] font-semibold font-body mb-4">2x industry average</div>
      <div className="flex items-end gap-1.5 h-14">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            whileInView={{ height: `${h}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="flex-1 rounded-t-sm"
            style={{
              background: i === bars.length - 1
                ? 'linear-gradient(180deg, #00E87A, #00C068)'
                : 'rgba(255,255,255,0.1)',
              alignSelf: 'flex-end',
              maxHeight: '100%',
            }}
          />
        ))}
      </div>
    </div>
  )
}

// Real-time insights mock
function InsightsMock() {
  return (
    <div className="p-4 space-y-2">
      {[
        { label: 'Revenue Today', value: '$12,480', up: true },
        { label: 'Active Plans', value: '2,847', up: true },
        { label: 'Cancelled', value: '12', up: false },
      ].map((item) => (
        <div key={item.label} className="flex items-center justify-between">
          <span className="text-xs text-gray-500 font-body">{item.label}</span>
          <span className={`text-xs font-bold font-display ${item.up ? 'text-[#00E87A]' : 'text-red-400'}`}>
            {item.up ? '↑' : '↓'} {item.value}
          </span>
        </div>
      ))}
    </div>
  )
}

// Payment recovery mock
function RecoveryMock() {
  const steps = [
    { label: 'Payment Failed', status: 'fail', icon: '✕' },
    { label: 'Smart Retry', status: 'process', icon: '↻' },
    { label: 'Recovered', status: 'success', icon: '✓' },
  ]
  return (
    <div className="px-4 py-3 flex items-center justify-between gap-2">
      {steps.map((step, i) => (
        <div key={step.label} className="flex items-center gap-2">
          <div className={`flex flex-col items-center gap-1`}>
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold
              ${step.status === 'fail' ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                : step.status === 'process' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                : 'bg-[#00E87A]/20 text-[#00E87A] border border-[#00E87A]/30'}`}>
              {step.icon}
            </div>
            <span className="text-[10px] text-gray-500 font-body text-center leading-tight">{step.label}</span>
          </div>
          {i < steps.length - 1 && (
            <div className="w-6 h-px bg-white/10 -mt-4" />
          )}
        </div>
      ))}
    </div>
  )
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Benefits() {
  return (
    <section id="benefits" className="section-pad">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <Badge variant="green" className="mb-4">Benefits</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white tracking-tight mt-4">
            Built To Help You{' '}
            <span className="gradient-text">Grow</span>
          </h2>
        </motion.div>

        {/* Grid layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 lg:grid-cols-5 gap-4"
        >
          {/* Left column — 2 tall cards */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {/* Card: MRR */}
            <motion.div variants={cardVariants} className="flex-1">
              <GlowCard className="h-full flex flex-col">
                <MRRDashboard />
                <div className="px-5 pb-5">
                  <h3 className="text-base font-display font-bold text-white mb-1.5">
                    Build Monthly Recurring Revenue
                  </h3>
                  <p className="text-sm text-gray-400 font-body leading-relaxed">
                    Predictable, compounding revenue that grows every month on autopilot.
                  </p>
                </div>
              </GlowCard>
            </motion.div>

            {/* Card: 2X AOV */}
            <motion.div variants={cardVariants} className="flex-1">
              <GlowCard className="h-full flex flex-col">
                <AOVMock />
                <div className="px-5 pb-5">
                  <h3 className="text-base font-display font-bold text-white mb-1.5">
                    2X Your Average Order Value
                  </h3>
                  <p className="text-sm text-gray-400 font-body leading-relaxed">
                    Smart upsells and bundled subscriptions double your revenue per customer.
                  </p>
                </div>
              </GlowCard>
            </motion.div>
          </div>

          {/* Right column — 3 cards */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            {/* Card: Real-time insights */}
            <motion.div variants={cardVariants}>
              <GlowCard>
                <div className="p-5 pb-3 flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-base font-display font-bold text-white">Real-Time Revenue Insights</h3>
                      <span className="flex items-center gap-1 text-[10px] text-[#00E87A] font-bold font-body bg-[#00E87A]/10 border border-[#00E87A]/20 px-2 py-0.5 rounded-full">
                        <span className="w-1 h-1 rounded-full bg-[#00E87A] live-dot" />
                        Live
                      </span>
                    </div>
                    <p className="text-sm text-gray-400 font-body">Know your numbers in real-time — no spreadsheets needed.</p>
                  </div>
                  <TrendingUp size={20} className="text-[#00E87A] shrink-0" />
                </div>
                <InsightsMock />
              </GlowCard>
            </motion.div>

            {/* Card: Less busywork */}
            <motion.div variants={cardVariants}>
              <GlowCard>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-base font-display font-bold text-white mb-1">Less Busywork, More Growth</h3>
                      <p className="text-sm text-gray-400 font-body">Automate the repetitive so you can focus on scaling.</p>
                    </div>
                    <Zap size={20} className="text-[#00E87A] shrink-0" />
                  </div>
                  <div className="space-y-2">
                    {[
                      'Auto-retry failed payments',
                      'Automated subscriber emails',
                      'One-click subscription pausing',
                      'Smart dunning management',
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-2.5">
                        <CheckCircle size={14} className="text-[#00E87A] shrink-0" />
                        <span className="text-sm text-gray-300 font-body">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </GlowCard>
            </motion.div>

            {/* Card: Fewer failed payments */}
            <motion.div variants={cardVariants}>
              <GlowCard>
                <div className="p-5 pb-3">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <h3 className="text-base font-display font-bold text-white mb-1">Fewer Failed Payments</h3>
                      <p className="text-sm text-gray-400 font-body">Smart Salvage AI recovers lost revenue automatically.</p>
                    </div>
                    <ShieldCheck size={20} className="text-[#00E87A] shrink-0" />
                  </div>
                </div>
                <RecoveryMock />
              </GlowCard>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6"
        >
          <div className="relative rounded-2xl border border-white/10 overflow-hidden p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6"
            style={{ background: 'linear-gradient(135deg, rgba(0,232,122,0.08) 0%, rgba(0,200,255,0.04) 100%)' }}>
            {/* Background glow */}
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-20"
              style={{ background: 'radial-gradient(#00E87A, transparent 70%)', filter: 'blur(40px)' }} />
            <div>
              <h3 className="text-2xl sm:text-3xl font-display font-black text-white mb-2">
                Skyrocket Profits With Monthly<br className="hidden sm:block" /> Recurring Revenue
              </h3>
              <p className="text-gray-400 font-body text-sm">Join 500+ brands already growing with Apptics.</p>
            </div>
            <Button size="lg" variant="primary" className="shrink-0">
              Request a Demo
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
