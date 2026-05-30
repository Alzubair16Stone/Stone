import { motion } from 'framer-motion'
import {
  Activity,
  Briefcase,
  Code2,
  Mail,
  Share2,
  User,
} from 'lucide-react'
import type { BentoSection } from '../../lib/site'
import { BentoCard } from '../ui/BentoCard'

const iconFor = (id: string) => {
  const map: Record<string, typeof User> = {
    about: User,
    tech_stack: Code2,
    status: Activity,
    projects: Briefcase,
    contact: Mail,
    social: Share2,
  }
  return map[id] ?? Code2
}

/** First row: narrow + wide. Middle: singles. Last: full width for rich content. */
function bentoCellClass(index: number, total: number): string {
  if (total <= 0) return ''
  if (total === 1) return 'lg:col-span-3'
  if (index === 0) return 'lg:col-span-1'
  if (index === 1) return 'lg:col-span-2'
  if (index === total - 1) return 'lg:col-span-3'
  return 'lg:col-span-1'
}

function bodyLayoutClass(index: number, total: number): string {
  if (index === total - 1) {
    return 'lg:columns-2 lg:gap-x-10 lg:[column-fill:_balance] lg:[column-rule:1px_solid_rgba(255,255,255,0.06)]'
  }
  if (index === 1) {
    return 'lg:max-w-none'
  }
  return ''
}

type BentoGridProps = {
  sections: BentoSection[]
}

export function BentoGrid({ sections }: BentoGridProps) {
  const total = sections.length

  return (
    <motion.section
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 sm:pb-20"
      aria-label="Profile overview"
    >
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-white/45">
            Bento
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            At a glance
          </h2>
        </div>
      </div>
      <div className="grid auto-rows-fr grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-3">
        {sections.map((section, index) => {
          const Icon = iconFor(section.id)
          const isStack = 'items' in section && Array.isArray(section.items)
          const span = bentoCellClass(index, total)
          const layout = bodyLayoutClass(index, total)
          const isWideLane = index === 1 || index === total - 1

          return (
            <div key={section.id} id={section.id} className={span}>
              <BentoCard delay={0.05 * index} className={isWideLane ? 'min-h-[160px]' : ''}>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[rgba(255,255,255,0.1)] bg-white/[0.04]">
                      <Icon className="h-5 w-5 text-[#0070f3]" aria-hidden />
                    </span>
                    <h3 className="truncate text-lg font-semibold tracking-tight text-white">
                      {section.title}
                    </h3>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-widest text-white/35">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                {'content' in section && section.content ? (
                  <p
                    className={`text-sm leading-relaxed text-[#a3a3a3] sm:text-base ${layout}`}
                  >
                    {section.content}
                  </p>
                ) : null}
                {isStack && section.items ? (
                  <ul
                    className={`mt-5 flex flex-wrap gap-2 ${index === 1 ? 'lg:gap-2.5' : ''}`}
                  >
                    {section.items.map((item) => (
                      <li key={item}>
                        <span className="inline-flex rounded-lg border border-[rgba(255,255,255,0.1)] bg-black/30 px-3 py-1.5 font-mono text-xs text-white/85">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </BentoCard>
            </div>
          )
        })}
      </div>
    </motion.section>
  )
}
