import { motion } from 'framer-motion'
import Badge from './ui/Badge'
import Button from './ui/Button'
import GlowCard from './ui/GlowCard'

const testimonials = [
  {
    name: 'Mohammed Z.',
    title: '8 Figure Brand Owner',
    quote: 'The Apptics checkout boosted our revenue beyond expectations. We saw a 34% lift in subscription conversions within the first month.',
    emoji: '🚀',
    rating: 5,
    metric: '+34% conversions',
    color: '#00E87A',
    initials: 'MZ',
    bg: 'from-emerald-500 to-teal-600',
  },
  {
    name: 'Saamir M.',
    title: '8 Figure Brand Owner & Youtuber',
    quote: "We're making way more money thanks to the Apptics team. The recurring revenue model transformed how we think about our entire business.",
    emoji: '💰',
    rating: 5,
    metric: '3x MRR growth',
    color: '#00C8FF',
    initials: 'SM',
    bg: 'from-blue-500 to-indigo-600',
  },
  {
    name: 'Lauren S.',
    title: '7 Figure Brand Owner',
    quote: 'Apptics keeps everything streamlined, optimized, and results-driven. It\'s the only subscription platform I\'d recommend to any serious ecom brand.',
    emoji: '⚡',
    rating: 5,
    metric: '$2M+ recovered',
    color: '#A78BFA',
    initials: 'LS',
    bg: 'from-violet-500 to-purple-600',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-pad">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <Badge variant="green" className="mb-4">Case Studies</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white tracking-tight mt-4 mb-4">
            See The{' '}
            <span className="gradient-text">Real Results</span>
          </h2>
          <p className="text-gray-400 font-body text-base sm:text-lg max-w-xl mx-auto">
            Discover how 8-figure brands use Apptics to skyrocket growth and build unstoppable recurring revenue.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {testimonials.map((t, i) => (
            <motion.div key={i} variants={cardVariants} className="h-full">
              <GlowCard className="h-full flex flex-col p-6 gap-5">
                {/* Top: emoji + metric badge */}
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                    style={{ background: `${t.color}15`, border: `1px solid ${t.color}30` }}>
                    {t.emoji}
                  </div>
                  <div className="px-2.5 py-1 rounded-full text-xs font-bold font-body"
                    style={{ background: `${t.color}15`, color: t.color, border: `1px solid ${t.color}30` }}>
                    {t.metric}
                  </div>
                </div>

                {/* Stars */}
                <div className="flex gap-0.5">
                  {[...Array(t.rating)].map((_, j) => (
                    <svg key={j} className="w-4 h-4" viewBox="0 0 20 20" fill="#00E87A">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-300 font-body text-sm leading-relaxed flex-1">
                  "{t.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-3 border-t border-white/8">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.bg} flex items-center justify-center text-white text-sm font-bold font-display shrink-0`}>
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-sm font-display font-bold text-white">{t.name}</div>
                    <div className="text-xs text-gray-500 font-body">{t.title}</div>
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Button size="lg" variant="primary">
            Request a Demo
          </Button>
          <p className="text-xs text-gray-600 mt-3 font-body">No credit card required · Setup in under 24h</p>
        </motion.div>
      </div>
    </section>
  )
}
