import { GridCanvasBackground } from './GridCanvasBackground'

export function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <GridCanvasBackground />
      <div className="noise-overlay absolute inset-0" aria-hidden />
      <div
        className="absolute -left-1/4 top-[-20%] h-[55%] w-[70%] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0, 112, 243, 0.18) 0%, transparent 65%)',
        }}
        aria-hidden
      />
      <div
        className="absolute -right-1/4 bottom-[-10%] h-[50%] w-[60%] rounded-full blur-[100px]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255, 255, 255, 0.06) 0%, transparent 60%)',
        }}
        aria-hidden
      />
      <div
        className="absolute left-1/2 top-1/2 h-[40%] w-[50%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[140px]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0, 112, 243, 0.08) 0%, transparent 70%)',
        }}
        aria-hidden
      />
    </div>
  )
}
