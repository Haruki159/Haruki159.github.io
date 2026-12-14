import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '@/hooks/useTheme'
import { Navbar } from '@/components/layout/Navbar'
import { FloatingControls } from '@/components/FloatingControls'
import { Cursor } from '@/components/ui/Cursor'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Skills } from '@/components/sections/Skills'
import { Projects } from '@/components/sections/Projects'
import { Education } from '@/components/sections/Education'
import { Contact } from '@/components/sections/Contact'

function App() {
  const { theme, mounted } = useTheme()
  const { i18n: i18nInstance } = useTranslation()

  // Синхронизируем атрибут lang у <html> с текущим языком i18next (доступность)
  useEffect(() => {
    document.documentElement.lang = i18nInstance.language
    document.documentElement.dir = i18nInstance.language === 'ru' ? 'ltr' : 'ltr'
  }, [i18nInstance.language])

  // Тёмная/светлая тема уже применяется внутри useTheme; здесь лишь гарантируем
  // применение при смене через хук (для отклика вне React-цикла)
  useEffect(() => {
    if (!mounted) return
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme, mounted])

  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen flex flex-col selection:bg-[var(--accent)] selection:text-[var(--surface)]">
      <Cursor />
      <Navbar />

      <a
        href="#contact"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[var(--accent)] focus:text-[var(--surface)] focus:rounded focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        Перейти к контактам
      </a>

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>

      <footer className="border-t border-[var(--border)]/60 bg-[var(--surface)]/60 backdrop-blur-sm py-8 text-center text-xs text-muted-var opacity-70">
        Зырянов Артем Владимирович · Junior Frontend Developer{' '}
        <span className="mx-1">|</span>
        <a
          href="https://github.com/haruki159"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--accent)] hover:underline focus-visible:underline"
        >
          GitHub
        </a>
        <span className="mx-1">|</span>
        <a
          href="https://t.me/zyryanov210"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--accent)] hover:underline focus-visible:underline"
        >
          Telegram
        </a>
      </footer>

      <FloatingControls />
    </div>
  )
}

export default App
