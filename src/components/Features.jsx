import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import Badge from './ui/Badge'
import GlowCard from './ui/GlowCard'

// ── Card 1: Animated subscriber notifications ──────────────────────
function SubscriberMock() {
  const [pills, setPills] = useState([
    { id: 1, name: 'Alex M.', amount: '$39.99', product: 'Monthly Box', visible: true },
    { id: 2, name: 'Sarah K.', amount: '$59.99', product: 'Premium Plan', visible: true },
    { id: 3, name: 'Jordan R.', amount: '$24.99', product: 'Basic Bundle', visible: true },
  ])
  const [counter, setCounter] = useState(1847)

  useEffect(() => {
    const names = ['Chris P.', 'Emma L.', 'David W.', 'Mia T.', 'Ryan B.', 'Sophie N.']
    const products = ['Monthly Box', 'Annual Plan', 'Premium Bundle', 'Starter Kit']
    const amounts = ['$29.99', '$39.99', '$49.99', '$59.99', '$79.99']

    const interval = setInterval(() => {
      const newPill = {
        id: Date.now(),
        name: names[Math.floor(Math.random() * names.length)],
        amount: amounts[Math.floor(Math.random() * amounts.length)],
        product: products[Math.floor(Math.random() * products.length)],
        visible: true,
      }
      setPills(prev => [newPill, ...prev].slice(0, 3))
      setCounter(c => c + 1)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="p-4 space-y-2">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-gray-500 font-body">New Subscribers</span>
        <span className="text-xs font-bold text-[#00E87A] font-body">{counter.toLocaleString()} total</span>
      </div>
      {pills.map((pill, i) => (
        <motion.div
          key={pill.id}
          initial={{ opacity: 0, x: 20, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.4, delay: i * 0.08 }}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl border border-white/8"
          style={{ background: 'rgba(0,232,122,0.04)' }}
        >
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#00E87A] to-[#00C8FF] flex items-center justify-center text-[10px] font-bold text-[#080810]">
            {pill.name[0]}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-semibold text-white font-body truncate">{pill.name}</div>
            <div className="text-[10px] text-gray-500 font-body">{pill.product}</div>
          </div>
          <div className="text-sm font-bold text-[#00E87A] font-display">{pill.amount}</div>
        </motion.div>
      ))}
    </div>
  )
}

// ── Card 2: Mini cart checkout UI ─────────────────────────────────
function CheckoutMock() {
  const [added, setAdded] = useState(false)
  const [upsell, setUpsell] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setAdded(true), 1000)
    const t2 = setTimeout(() => setUpsell(true), 2500)
    const reset = setInterval(() => {
      setAdded(false); setUpsell(false)
      setTimeout(() => setAdded(true), 1000)
      setTimeout(() => setUpsell(true), 2500)
    }, 5000)
    return () => { clearTimeout(t1); clearTimeout(t2); clearInterval(reset) }
  }, [])

  return (
    <div className="p-4 space-y-3">
      {/* Cart item */}
      <div className="flex items-center gap-3 p-3 rounded-xl border border-white/8 bg-white/[0.02]">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/30 to-blue-500/30 border border-white/10 flex items-center justify-center text-lg">
          📦
        </div>
        <div className="flex-1">
          <div className="text-sm font-semibold text-white font-body">Wellness Bundle</div>
          <div className="text-xs text-gray-500 font-body">Monthly subscription</div>
        </div>
        <div className="text-sm font-bold text-white font-display">$49.99</div>
      </div>

      {/* Upsell card */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: upsell ? 1 : 0, height: upsell ? 'auto' : 0 }}
        transition={{ duration: 0.4 }}
        className="overflow-hidden"
      >
        <div className="flex items-center gap-3 p-3 rounded-xl border border-[#00E87A]/20 bg-[#00E87A]/5">
          <div className="text-lg">⚡</div>
          <div className="flex-1">
            <div className="text-xs text-[#00E87A] font-bold font-body">Upsell Offer!</div>
            <div className="text-xs text-gray-400 font-body">Add Premium Pack for $12</div>
          </div>
          <button className="text-xs bg-[#00E87A] text-[#080810] font-bold px-2 py-1 rounded-lg font-body">Add</button>
        </div>
      </motion.div>

      {/* Checkout button */}
      <motion.button
        animate={added ? { background: '#00E87A', color: '#080810' } : { background: 'rgba(255,255,255,0.05)', color: '#fff' }}
        transition={{ duration: 0.3 }}
        className="w-full py-3 rounded-xl font-bold text-sm font-body border border-white/10 transition-all"
      >
        {added ? '✓ Added to Cart' : 'Add to Cart'}
      </motion.button>

      <div className="flex items-center justify-center gap-4 pt-1">
        {['visa', 'mc', 'amex', 'paypal'].map((p) => (
          <div key={p} className="px-2 py-1 rounded border border-white/10 bg-white/5 text-[9px] text-gray-500 font-body uppercase">
            {p}
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Card 3: Animated bar chart revenue ───────────────────────────
function RevenueMock() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const bars = [
    { label: 'JAN', height: 45, value: 380 },
    { label: 'FEB', height: 62, value: 520 },
    { label: 'MAR', height: 55, value: 460 },
    { label: 'APR', height: 78, value: 650 },
    { label: 'MAY', height: 70, value: 580 },
    { label: 'JUN', height: 95, value: 780 },
  ]

  return (
    <div ref={ref} className="p-4">
      <div className="flex items-end justify-between mb-2">
        <div>
          <div className="text-xl font-display font-black text-white">$1,256,345</div>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="text-xs text-[#00E87A] font-bold font-body">↑ +23%</span>
            <span className="text-xs text-gray-500 font-body">from last year</span>
          </div>
        </div>
        <div className="text-[10px] text-gray-600 font-body">2024 Revenue</div>
      </div>

      <div className="flex items-end justify-between gap-2 h-24 mt-4">
        {bars.map((bar, i) => (
          <div key={bar.label} className="flex-1 flex flex-col items-center gap-1">
            <motion.div
              initial={{ height: 0 }}
              animate={inView ? { height: `${bar.height}%` } : { height: 0 }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="w-full rounded-t-md"
              style={{
                background: i === bars.length - 1
                  ? 'linear-gradient(180deg, #00E87A 0%, #00C068 100%)'
                  : i === bars.length - 2
                    ? 'rgba(0,232,122,0.4)'
                    : 'rgba(255,255,255,0.1)',
                boxShadow: i === bars.length - 1 ? '0 0 16px rgba(0,232,122,0.4)' : 'none',
                maxHeight: '100%',
                alignSelf: 'flex-end',
              }}
            />
            <span className="text-[9px] text-gray-600 font-body">{bar.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Main Features Component ───────────────────────────────────────
const features = [
  {
    title: 'Create & Manage Subscriptions',
    description: 'Turn one-time buyers into subscribers without lifting a finger.',
    mock: <SubscriberMock />,
    span: 'col-span-1',
  },
  {
    title: 'Custom Checkouts & Upsells',
    description: 'Convert more visitors with smart checkouts, built-in upsells, and flexible payments.',
    mock: <CheckoutMock />,
    span: 'col-span-1',
  },
  {
    title: 'Analyze Revenue & Projections',
    description: 'See real-time revenue insights and forecasts to make smarter business decisions.',
    mock: <RevenueMock />,
    span: 'col-span-1 lg:col-span-1',
  },
]

export default function Features() {
  return (
    <section id="features" className="section-pad">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <Badge variant="green" className="mb-4">Features</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white leading-tight tracking-tight mt-4 max-w-3xl mx-auto">
            Transform Your eCom Store Into a{' '}
            <span className="gradient-text">Subscription Powerhouse</span>
          </h2>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={feature.span}
            >
              <GlowCard className="h-full flex flex-col">
                {/* Mock UI */}
                <div className="border-b border-white/8">
                  {feature.mock}
                </div>
                {/* Text */}
                <div className="p-5 flex-1">
                  <h3 className="text-base font-display font-bold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed font-body">
                    {feature.description}
                  </p>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
