import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { id: 'about', key: 'nav.about' },
  { id: 'skills', key: 'nav.skills' },
  { id: 'projects', key: 'nav.projects' },
  { id: 'education', key: 'nav.education' },
  { id: 'contact', key: 'nav.contact' },
]

export function Navbar() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--border)]/60 bg-[var(--bg)]/80 backdrop-blur-md"
      aria-label="Основная навигация"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-heading font-bold text-xl tracking-tight text-[var(--text)]">AZ</span>
            <span className="font-heading font-semibold text-base text-[var(--accent)]">Dev</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-[var(--text)]/70 hover:text-[var(--accent)] transition-colors"
              >
                {t(link.key)}
              </a>
            ))}
          </div>

          <button
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Открыть меню"
            aria-expanded={open}
            className="md:hidden p-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--accent)] hover:text-[var(--surface)] transition-colors"
          >
            {open ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-[var(--border)]/60 bg-[var(--bg)]/90 backdrop-blur-md pb-6">
          <div className="max-w-7xl mx-auto px-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className="block px-4 py-3 text-sm font-medium text-[var(--text)] hover:bg-[var(--accent)] hover:text-[var(--surface)] rounded-xl transition-colors"
              >
                {t(link.key)}
              </a>
            ))}
            <div className="pt-4 grid grid-cols-2 gap-3">
              <button className="px-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--accent)] hover:text-[var(--surface)] transition-colors">
                {t('controls.theme')}
              </button>
              <button className="px-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--accent)] hover:text-[var(--surface)] transition-colors">
                {t('controls.language')}
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
