import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Badge from './ui/Badge'
import { Link2, Lightbulb, ShoppingCart, BarChart2 } from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Connect your business',
    description: 'Sync your Shopify store and payment processors in under 2 minutes. No developers required.',
    icon: Link2,
    mock: <ConnectMock />,
  },
  {
    number: '02',
    title: 'Unlock your growth strategy',
    description: 'Answer a few questions about your goals. We build a tailored subscription strategy for your brand.',
    icon: Lightbulb,
    mock: <StrategyMock />,
  },
  {
    number: '03',
    title: 'Turn clicks into cash',
    description: 'Launch your custom checkout and start converting visitors into paying subscribers instantly.',
    icon: ShoppingCart,
    mock: <CheckoutFlowMock />,
  },
  {
    number: '04',
    title: 'Grow on autopilot',
    description: 'Watch your MRR climb. Automated retries, insights, and AI-powered recovery work 24/7.',
    icon: BarChart2,
    mock: <AnalyticsMock />,
  },
]

// ── Step mocks ─────────────────────────────────────────────────────

function ConnectMock() {
  return (
    <div className="p-5 space-y-3">
      <div className="text-xs text-gray-500 font-body mb-3">Connect platforms</div>
      {[
        { name: 'Shopify', color: '#96BF48', status: 'Connected', letter: 'S' },
        { name: 'Stripe', color: '#635BFF', status: 'Connected', letter: 'St' },
        { name: 'Klaviyo', color: '#F7C948', status: 'Syncing...', letter: 'K' },
      ].map((item) => (
        <div key={item.name} className="flex items-center gap-3 p-2.5 rounded-xl border border-white/8 bg-white/[0.02]">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold"
            style={{ background: item.color }}>
            {item.letter}
          </div>
          <span className="flex-1 text-sm text-white font-body">{item.name}</span>
          <span className={`text-xs font-body font-semibold ${item.status === 'Connected' ? 'text-[#00E87A]' : 'text-yellow-400'}`}>
            {item.status === 'Connected' ? '✓ ' : '◌ '}{item.status}
          </span>
        </div>
      ))}
    </div>
  )
}

function StrategyMock() {
  return (
    <div className="p-5 space-y-3">
      <div className="text-xs text-gray-500 font-body mb-1">Growth questionnaire</div>
      {[
        { q: 'What is your monthly revenue?', a: '$50k – $200k' },
        { q: 'Primary business goal?', a: 'Increase LTV' },
        { q: 'Current subscription rate?', a: '< 5%' },
      ].map((item, i) => (
        <div key={i} className="space-y-1">
          <div className="text-xs text-gray-500 font-body">{item.q}</div>
          <div className="px-3 py-2 rounded-lg border border-white/8 bg-white/[0.03] text-sm text-white font-body">
            {item.a}
          </div>
        </div>
      ))}
    </div>
  )
}

function CheckoutFlowMock() {
  return (
    <div className="p-5 space-y-3">
      <div className="text-xs text-gray-500 font-body mb-1">Checkout preview</div>
      <div className="rounded-xl border border-white/8 overflow-hidden">
        <div className="px-4 py-2 bg-[#00E87A]/10 border-b border-white/8">
          <span className="text-xs text-[#00E87A] font-bold font-body">🛍️ Apptics Checkout</span>
        </div>
        <div className="p-3 space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500/30 to-blue-500/30 text-center leading-8 text-sm">📦</div>
            <div className="flex-1">
              <div className="text-xs text-white font-body font-semibold">Wellness Bundle</div>
              <div className="text-[10px] text-gray-500 font-body">Monthly · Cancel anytime</div>
            </div>
            <div className="text-sm font-bold text-white font-display">$49.99</div>
          </div>
          <div className="w-full py-2 rounded-lg bg-[#00E87A] text-[#080810] text-xs font-bold text-center font-body">
            Subscribe Now →
          </div>
        </div>
      </div>
    </div>
  )
}

function AnalyticsMock() {
  return (
    <div className="p-5 space-y-3">
      <div className="flex items-center justify-between">
        <div className="text-xs text-gray-500 font-body">Autopilot Dashboard</div>
        <span className="flex items-center gap-1 text-[10px] text-[#00E87A] font-bold font-body">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00E87A] live-dot" />Live
        </span>
      </div>
      {[
        { label: 'MRR', value: '$84,320', trend: '+18%' },
        { label: 'Recovery Rate', value: '94.2%', trend: '+3%' },
        { label: 'Avg LTV', value: '$847', trend: '+31%' },
      ].map((m) => (
        <div key={m.label} className="flex items-center justify-between p-2 rounded-lg bg-white/[0.03] border border-white/8">
          <span className="text-xs text-gray-400 font-body">{m.label}</span>
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-white font-display">{m.value}</span>
            <span className="text-xs text-[#00E87A] font-bold font-body">{m.trend}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function Onboarding() {
  const [activeStep, setActiveStep] = useState(0)

  // Auto-advance steps
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length)
    }, 3500)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="onboarding" className="section-pad">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <Badge variant="green" className="mb-4">Onboarding</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white tracking-tight mt-4">
            Effortless Onboarding{' '}
            <span className="gradient-text">In Minutes</span>
          </h2>
        </motion.div>

        {/* Stepper layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Left: step list */}
          <div className="space-y-2">
            {steps.map((step, i) => {
              const Icon = step.icon
              const isActive = activeStep === i
              return (
                <motion.button
                  key={i}
                  onClick={() => setActiveStep(i)}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'border-[#00E87A]/40 bg-[#00E87A]/6'
                      : 'border-white/8 bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.03]'
                  }`}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <div className="flex items-start gap-4">
                    {/* Number */}
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-display font-black shrink-0 transition-all duration-300 ${
                      isActive
                        ? 'bg-[#00E87A] text-[#080810] shadow-glow-sm'
                        : 'bg-white/5 text-gray-500 border border-white/10'
                    }`}>
                      {step.number}
                    </div>
                    {/* Content */}
                    <div className="flex-1 min-w-0 pt-1">
                      <div className="flex items-center gap-2">
                        <h3 className={`text-sm font-display font-bold transition-colors ${
                          isActive ? 'text-white' : 'text-gray-400'
                        }`}>
                          {step.title}
                        </h3>
                        {isActive && (
                          <Icon size={13} className="text-[#00E87A] shrink-0" />
                        )}
                      </div>
                      <AnimatePresence mode="wait">
                        {isActive && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="text-xs text-gray-400 font-body mt-1.5 leading-relaxed"
                          >
                            {step.description}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                  {/* Progress bar */}
                  {isActive && (
                    <motion.div
                      className="mt-3 h-0.5 rounded-full overflow-hidden bg-white/10"
                    >
                      <motion.div
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 3.5, ease: 'linear' }}
                        className="h-full rounded-full"
                        style={{ background: 'linear-gradient(90deg, #00E87A, #00C8FF)' }}
                      />
                    </motion.div>
                  )}
                </motion.button>
              )
            })}
          </div>

          {/* Right: mock UI */}
          <div className="lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 20, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -20, scale: 0.97 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-white/10 overflow-hidden"
                style={{ background: 'rgba(10,10,20,0.9)' }}
              >
                {/* Browser chrome */}
                <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-white/8">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                  <span className="ml-3 text-xs text-gray-600 font-body">Step {steps[activeStep].number}</span>
                </div>
                {/* Step mock */}
                {steps[activeStep].mock}
              </motion.div>
            </AnimatePresence>

            {/* Step dots */}
            <div className="flex items-center justify-center gap-2 mt-4">
              {steps.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveStep(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === activeStep ? 'w-6 h-1.5 bg-[#00E87A]' : 'w-1.5 h-1.5 bg-white/20'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
