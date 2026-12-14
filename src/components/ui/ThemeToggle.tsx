import { useTheme } from '@/hooks/useTheme'
import { Sun, Moon } from 'lucide-react'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      aria-label="Сменить тему оформления"
      aria-pressed={theme === 'dark'}
      className="rounded-full p-2 border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--accent)] hover:text-[var(--surface)] transition-colors"
    >
      {theme === 'dark' ? (
        <Sun className="w-5 h-5" aria-hidden="true" />
      ) : (
        <Moon className="w-5 h-5" aria-hidden="true" />
      )}
    </button>
  )
}
