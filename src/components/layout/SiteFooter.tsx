import { Link2, Mail, MessagesSquare } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="border-t border-[rgba(255,255,255,0.08)] bg-[#050505]/80 py-10 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
        <p className="font-mono text-xs text-white/40">
          © {new Date().getFullYear()} · Built with Vite & React
        </p>
        <div className="flex items-center gap-2">
          {[
            { href: 'https://github.com', label: 'GitHub profile', Icon: Link2 },
            { href: 'https://linkedin.com', label: 'LinkedIn profile', Icon: Mail },
            { href: 'https://twitter.com', label: 'Social', Icon: MessagesSquare },
          ].map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(255,255,255,0.1)] text-white/60 transition-colors hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
              aria-label={label}
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
