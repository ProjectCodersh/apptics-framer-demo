import { motion } from 'framer-motion'
import { Send } from 'lucide-react'

const links = {
  Explore: [
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Calculator', href: '#calculator' },
    { label: 'Onboarding', href: '#onboarding' },
  ],
  Help: [
    { label: 'FAQs', href: '#faq' },
    { label: 'Documentation', href: '#docs' },
    { label: 'Status', href: '#status' },
  ],
  'Contact Us': [
    { label: 'Telegram', href: 'https://t.me/apptics', external: true },
    { label: 'hello@apptics.ai', href: 'mailto:hello@apptics.ai', external: true },
  ],
}

export default function Footer() {
  return (
    <footer className="relative border-t border-white/8">
      {/* Top gradient line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand col */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#00E87A] flex items-center justify-center shadow-[0_0_16px_rgba(0,232,122,0.35)]">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 2L14 5.5V10.5L8 14L2 10.5V5.5L8 2Z" fill="#080810" />
                  <circle cx="8" cy="8" r="2.5" fill="#080810" />
                </svg>
              </div>
              <span className="text-white font-display font-bold text-xl tracking-tight">Apptics</span>
            </a>
            <p className="text-sm text-gray-500 font-body leading-relaxed max-w-xs">
              The all-in-one subscription platform built for Shopify brands that want predictable, compounding revenue.
            </p>
            {/* Telegram CTA */}
            <a
              href="https://t.me/apptics"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-5 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-gray-300 hover:text-white hover:border-white/20 transition-colors font-body"
            >
              <Send size={13} className="text-[#00E87A]" />
              Join us on Telegram
            </a>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-xs font-display font-bold text-white uppercase tracking-widest mb-4">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="text-sm text-gray-500 hover:text-white transition-colors font-body"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600 font-body">
            ©2025 Apptics. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {['Terms', 'Privacy', 'Cookies'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-xs text-gray-600 hover:text-gray-400 transition-colors font-body"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
