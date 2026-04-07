import { useState, useEffect, useRef } from 'react'
import { motion, useInView, animate } from 'framer-motion'
import Badge from './ui/Badge'
import Button from './ui/Button'
import GlowCard from './ui/GlowCard'

function AnimatedNumber({ value, prefix = '', suffix = '', decimals = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: false })
  const prevValue = useRef(0)

  useEffect(() => {
    if (!ref.current) return
    const node = ref.current
    const from = prevValue.current
    prevValue.current = value

    const ctrl = animate(from, value, {
      duration: 0.8,
      ease: 'easeOut',
      onUpdate(v) {
        node.textContent =
          prefix +
          (decimals > 0
            ? v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
            : Math.round(v).toLocaleString('en-US')) +
          suffix
      },
    })
    return () => ctrl.stop()
  }, [value, prefix, suffix, decimals])

  return <span ref={ref}>{prefix}{value.toLocaleString('en-US')}{suffix}</span>
}

function Slider({ label, min, max, step, value, onChange, format }) {
  const pct = ((value - min) / (max - min)) * 100

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm text-gray-400 font-body">{label}</label>
        <span className="text-sm font-display font-bold text-white">{format(value)}</span>
      </div>
      <div className="relative h-2 rounded-full bg-white/10">
        <div
          className="absolute top-0 left-0 h-full rounded-full transition-all"
          style={{
            width: `${pct}%`,
            background: 'linear-gradient(90deg, #00E87A, #00C8FF)',
          }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          style={{ zIndex: 2 }}
        />
        <div
          className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-2 border-[#00E87A] shadow-glow-sm pointer-events-none transition-all"
          style={{ left: `calc(${pct}% - 8px)` }}
        />
      </div>
    </div>
  )
}

export default function Calculator() {
  const [monthlyRevenue, setMonthlyRevenue] = useState(50000)
  const [aov, setAov] = useState(75)
  const [subRate, setSubRate] = useState(5)

  // Calculate projections
  const projectedSubRate = Math.min(subRate * 3.2, 85)
  const projectedMRR = Math.round(monthlyRevenue * (projectedSubRate / 100))
  const projectedARR = projectedMRR * 12
  const projectedAOV = Math.round(aov * 1.85)
  const uplift = projectedMRR - Math.round(monthlyRevenue * (subRate / 100))

  const metrics = [
    {
      label: 'Projected MRR',
      value: projectedMRR,
      prefix: '$',
      suffix: '',
      decimals: 0,
      color: '#00E87A',
      sub: `+$${uplift.toLocaleString()} from current`,
    },
    {
      label: 'Projected Annual Revenue',
      value: projectedARR,
      prefix: '$',
      suffix: '',
      decimals: 0,
      color: '#00C8FF',
      sub: 'Compounding growth',
    },
    {
      label: 'Estimated AOV Uplift',
      value: projectedAOV,
      prefix: '$',
      suffix: '',
      decimals: 0,
      color: '#A78BFA',
      sub: `From $${aov} baseline`,
    },
  ]

  return (
    <section id="calculator" className="section-pad">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <Badge variant="green" className="mb-4">ROI Calculator</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white tracking-tight mt-4 mb-4">
            Calculate How Apptics Can{' '}
            <span className="gradient-text">Transform Your Business</span>
          </h2>
          <p className="text-gray-400 font-body text-base max-w-lg mx-auto">
            Enter your numbers and see the impact Apptics can have on your revenue.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Inputs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <GlowCard className="p-6 sm:p-8 space-y-8" glowOnHover={false}>
              <div>
                <h3 className="text-base font-display font-bold text-white mb-1">Your Current Numbers</h3>
                <p className="text-xs text-gray-500 font-body">Drag the sliders to match your store</p>
              </div>

              <Slider
                label="Monthly Revenue"
                min={5000}
                max={500000}
                step={5000}
                value={monthlyRevenue}
                onChange={setMonthlyRevenue}
                format={(v) => `$${(v / 1000).toFixed(0)}k`}
              />
              <Slider
                label="Average Order Value"
                min={20}
                max={500}
                step={5}
                value={aov}
                onChange={setAov}
                format={(v) => `$${v}`}
              />
              <Slider
                label="Current Subscription Rate"
                min={0}
                max={50}
                step={1}
                value={subRate}
                onChange={setSubRate}
                format={(v) => `${v}%`}
              />

              {/* Assumptions note */}
              <div className="p-3 rounded-xl border border-white/8 bg-white/[0.02]">
                <p className="text-xs text-gray-500 font-body leading-relaxed">
                  <span className="text-[#00E87A] font-semibold">Apptics assumptions:</span> 3.2x subscription conversion rate, 85% AOV uplift via upsells and bundles.
                </p>
              </div>
            </GlowCard>
          </motion.div>

          {/* Results */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-4"
          >
            {metrics.map((metric, i) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <GlowCard className="p-5 flex items-center gap-4" glowOnHover={false}>
                  <div
                    className="w-1 self-stretch rounded-full shrink-0"
                    style={{ background: metric.color }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-gray-500 font-body mb-1">{metric.label}</div>
                    <div
                      className="text-2xl sm:text-3xl font-display font-black tabular-nums"
                      style={{ color: metric.color }}
                    >
                      <AnimatedNumber
                        value={metric.value}
                        prefix={metric.prefix}
                        suffix={metric.suffix}
                        decimals={metric.decimals}
                      />
                    </div>
                    <div className="text-xs text-gray-500 font-body mt-1">{metric.sub}</div>
                  </div>
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
                    style={{ background: `${metric.color}12`, border: `1px solid ${metric.color}25` }}
                  >
                    {i === 0 ? '📈' : i === 1 ? '💹' : '⚡'}
                  </div>
                </GlowCard>
              </motion.div>
            ))}

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="pt-2"
            >
              <Button size="lg" variant="primary" className="w-full justify-center">
                Request a Demo — Start Growing
              </Button>
              <p className="text-xs text-gray-600 text-center mt-2 font-body">
                Setup in 24h · No long-term contracts
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Slider thumb styles */}
      <style>{`
        input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; }
        input[type=range]::-moz-range-thumb { border: none; background: transparent; }
      `}</style>
    </section>
  )
}
