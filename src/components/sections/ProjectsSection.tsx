import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../../lib/site'
import { BentoCard } from '../ui/BentoCard'
import { ProjectThumb } from '../ui/ProjectThumb'

type ProjectsSectionProps = {
  projects: Project[]
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
      <div className="mb-8">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-white/45">
          Selected work
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">Projects</h2>
        <p className="mt-2 max-w-xl text-sm text-[#a3a3a3] sm:text-base">
          High-signal builds focused on performance, clarity, and resilient UX.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-2">
        {projects.map((project, i) => (
          <BentoCard key={project.name} delay={0.08 * i} className="min-h-[220px]">
            <div className="flex h-full flex-col">
              <ProjectThumb project={project} />
              <div className="mt-auto flex flex-1 flex-col gap-2">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold tracking-tight text-white">{project.name}</h3>
                  <motion.a
                    href={project.link}
                    whileHover={{ scale: 1.05, y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[rgba(255,255,255,0.12)] bg-white/[0.05] text-white transition-colors hover:border-white/25 hover:bg-white/[0.1]"
                    aria-label={`Open ${project.name}`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </motion.a>
                </div>
                <p className="text-sm leading-relaxed text-[#a3a3a3]">{project.description}</p>
              </div>
            </div>
          </BentoCard>
        ))}
      </div>
    </section>
  )
}
