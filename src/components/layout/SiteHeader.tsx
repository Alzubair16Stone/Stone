import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

const nav = [
  { label: 'Work', href: '#projects' },
  { label: 'Profile', href: '#about' },
  { label: 'Stack', href: '#tech_stack' },
]

export function SiteHeader() {
  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 border-b border-[rgba(255,255,255,0.08)] bg-[#050505]/55 backdrop-blur-xl backdrop-saturate-150"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2 text-sm font-semibold tracking-tight text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[rgba(255,255,255,0.12)] bg-white/[0.04]">
            <Sparkles className="h-4 w-4 text-[#0070f3]" aria-hidden />
          </span>
          <span className="hidden sm:inline">Stone</span>
        </a>
        <nav className="flex items-center gap-1 sm:gap-2" aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-xs font-medium tracking-wide text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white sm:text-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </motion.header>
  )
}
