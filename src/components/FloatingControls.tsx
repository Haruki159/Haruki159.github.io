import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { LangToggle } from '@/components/ui/LangToggle'

export function FloatingControls() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      <div className="glass rounded-xl p-2">
        <ThemeToggle />
        <LangToggle />
      </div>
    </div>
  )
}
