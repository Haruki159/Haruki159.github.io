import { useTranslation } from 'react-i18next'
import { Globe } from 'lucide-react'

export function LangToggle() {
  const { i18n } = useTranslation()
  const current = i18n.language

  const switchLang = () => {
    i18n.changeLanguage(current === 'ru' ? 'en' : 'ru')
  }

  return (
    <button
      onClick={switchLang}
      aria-label="Сменить язык"
      aria-pressed={current === 'en'}
      title={current === 'ru' ? 'Переключить на английский' : 'Переключить на русский'}
      className="rounded-full p-2 border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--accent)] hover:text-[var(--surface)] transition-colors"
    >
      <Globe className="w-5 h-5" aria-hidden="true" />
      <span className="sr-only">
        {current === 'ru' ? 'Переключить на английский' : 'Переключить на русский'}
      </span>
    </button>
  )
}
