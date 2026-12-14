import { useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

/**
 * Хук управления тёмной/светлой темой.
 * - При первом заходе уважает системную тему (prefers-color-scheme).
 * - Выбор пользователя сохраняется в localStorage.
 * - Класс .dark вешается на <html> для работы Tailwind (darkMode: 'class').
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>('dark')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const stored = localStorage.getItem('theme') as Theme | null
    const system = window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
    const initial = stored ?? system
    setTheme(initial)
    applyTheme(initial)
  }, [])

  const applyTheme = (next: Theme) => {
    document.documentElement.classList.toggle('dark', next === 'dark')
    document.documentElement.setAttribute('data-theme', next)
  }

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    localStorage.setItem('theme', next)
    applyTheme(next)
  }

  return { theme, toggleTheme, mounted }
}
