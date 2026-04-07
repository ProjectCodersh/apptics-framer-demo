import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Badge from './ui/Badge'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    q: 'How does Apptics work with my business?',
    a: 'Apptics integrates directly with your Shopify store in minutes — no developers needed. Once connected, you can launch custom subscription checkouts, automated upsells, and a fully branded subscriber portal. Our onboarding team guides you through setup and your first live subscription offer within 24 hours.',
  },
  {
    q: 'What happens to my subscriptions if my payment processor gets closed or shut down?',
    a: 'Apptics features built-in MID Management & Routing, which automatically reroutes transactions to a healthy processor if your primary one is shut down or suspended. Your subscribers never experience any disruption, and your revenue keeps flowing without any manual intervention from you.',
  },
  {
    q: 'Can I apply for payment processing with Apptics?',
    a: 'Yes. Apptics partners with a network of vetted payment processors across multiple verticals. If you need a new merchant account or a backup processor, our team can fast-track your application and typically have you approved and processing within 24–72 hours.',
  },
  {
    q: 'What payment processors are supported?',
    a: 'Apptics supports a wide range of processors including Stripe, NMI, Authorize.net, and several high-risk and international processors. Our multi-MID infrastructure means you can run multiple processors simultaneously for redundancy, optimized approval rates, and load balancing.',
  },
  {
    q: 'What verticals/niches are supported?',
    a: 'Apptics supports a broad range of e-commerce verticals including health & wellness, beauty & skincare, supplements, pet products, apparel, digital subscriptions, and more. We specialize in subscription-first brands that want to build predictable MRR — if you sell on Shopify and have a recurring product, we can support your business.',
  },
]

function FAQItem({ faq, index, isOpen, onToggle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
        isOpen
          ? 'border-[#00E87A]/30 bg-[#00E87A]/[0.04]'
          : 'border-white/8 bg-white/[0.02] hover:border-white/15'
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left cursor-pointer"
      >
        <span className={`text-sm sm:text-base font-display font-semibold transition-colors leading-snug ${
          isOpen ? 'text-white' : 'text-gray-300'
        }`}>
          {faq.q}
        </span>
        <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
          isOpen
            ? 'bg-[#00E87A] text-[#080810]'
            : 'bg-white/8 text-gray-400 border border-white/10'
        }`}>
          {isOpen ? <Minus size={13} strokeWidth={2.5} /> : <Plus size={13} strokeWidth={2.5} />}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="px-5 sm:px-6 pb-5 border-t border-white/8">
              <p className="text-sm text-gray-400 font-body leading-relaxed pt-4">
                {faq.a}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="section-pad">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge variant="green" className="mb-4">FAQs</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white tracking-tight mt-4 mb-4">
            Curated{' '}
            <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-gray-400 font-body text-sm">
            Everything you need to know about getting started with Apptics.
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>

        {/* Support note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 text-center"
        >
          <p className="text-sm text-gray-500 font-body">
            Still have questions?{' '}
            <a
              href="https://t.me/apptics"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00E87A] hover:underline font-semibold"
            >
              Chat with our team on Telegram →
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
