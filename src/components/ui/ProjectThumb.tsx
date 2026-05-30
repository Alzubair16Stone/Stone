import { LayoutDashboard } from 'lucide-react'
import { useState } from 'react'
import type { Project } from '../../lib/site'

function projectImg(project: Project): string | undefined {
  const v = (project as Project & { img?: string }).img
  if (typeof v !== 'string') return undefined
  const t = v.trim()
  return t.length > 0 ? t : undefined
}

/** Animated border ring (matches bento card glow, tuned for 12px radius). */
function ThumbBorderGlow() {
  return (
    <div
      className="pointer-events-none absolute inset-[-2px] overflow-hidden rounded-xl opacity-[0.26] transition-opacity duration-500 group-hover/thumb:opacity-100 motion-reduce:opacity-0 motion-reduce:group-hover/thumb:opacity-100"
      aria-hidden
    >
      <div
        className="animate-border-glow-spin absolute left-1/2 top-1/2 h-[220%] w-[220%] -translate-x-1/2 -translate-y-1/2 opacity-90"
        style={{
          background:
            'conic-gradient(from 0deg, transparent 0%, rgba(0,112,243,0.55) 12%, rgba(255,255,255,0.18) 28%, transparent 40%, transparent 55%, rgba(0,140,255,0.45) 68%, rgba(255,255,255,0.12) 82%, transparent 100%)',
        }}
      />
      <div
        className="animate-border-glow absolute inset-0 rounded-xl"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(0,112,243,0.35), transparent 72%)',
        }}
      />
      <div
        className="animate-border-glow-sheen pointer-events-none absolute inset-0 rounded-xl"
        style={{
          background:
            'linear-gradient(125deg, transparent 30%, rgba(255,255,255,0.14) 48%, transparent 62%)',
        }}
      />
    </div>
  )
}

type ProjectThumbProps = {
  project: Project
}

export function ProjectThumb({ project }: ProjectThumbProps) {
  const [imgFailed, setImgFailed] = useState(false)
  const src = projectImg(project)
  const showImg = Boolean(src) && !imgFailed

  return (
    <div className="group/thumb relative mb-5 aspect-video w-full">
      <ThumbBorderGlow />
      <div className="relative overflow-hidden rounded-xl border border-[rgba(255,255,255,0.1)] bg-[#0a0a0a] shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]">
        {showImg ? (
          <>
            <img
              src={src}
              alt={`${project.name} preview`}
              loading="lazy"
              decoding="async"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover transition duration-700 ease-out group-hover/thumb:scale-[1.045] motion-reduce:transition-none motion-reduce:group-hover/thumb:scale-100"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/25"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.06]"
              aria-hidden
            />
          </>
        ) : (
          <div className="relative flex aspect-[16/9] h-full w-full items-center justify-center bg-gradient-to-br from-white/[0.07] via-[#0a0a0a] to-[#0070f3]/20">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(0,112,243,0.35),transparent_55%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_80%,rgba(255,255,255,0.08),transparent_50%)]" />
            <div className="relative flex h-full items-center justify-center p-6">
              <LayoutDashboard className="h-12 w-12 text-white/25" aria-hidden />
            </div>
          </div>
        )}
        <span className="absolute bottom-3 left-3 z-[1] rounded-md border border-white/10 bg-black/50 px-2 py-1 font-mono text-[10px] text-white/70 backdrop-blur-sm">
          {project.image_placeholder}
        </span>
      </div>
    </div>
  )
}
