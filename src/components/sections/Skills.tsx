import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import type { Skill } from '@/types/index'

const SKILLS: Skill[] = [
  { name: 'HTML/CSS', level: 'confident' },
  { name: 'JavaScript', level: 'confident' },
  { name: 'C#', level: 'confident' },
  { name: 'TypeScript', level: 'learning' },
  { name: 'React', level: 'learning' },
  { name: 'Rust', level: 'learning' },
]

export function Skills() {
  const { t } = useTranslation()

  return (
    <section id="skills" className="section-pad bg-[var(--surface-2)]" aria-labelledby="skills-heading">
      <div className="container-max">
        <div className="section-header">
          <motion.h2
            id="skills-heading"
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {t('skills.title')}
          </motion.h2>
          <div className="accent-line" />
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {SKILLS.map((skill, i) => {
            const isConfident = skill.level === 'confident'
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm hover:shadow-lg transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-medium text-[var(--text)]">{skill.name}</span>
                  <span
                    className={`text-[10px] font-heading uppercase tracking-wider px-2 py-0.5 rounded ${
                      isConfident
                        ? 'border-[var(--accent)]/40 bg-[var(--accent)]/5 text-[var(--accent)]'
                        : 'border-[var(--border)]/50 text-[var(--text)]/50'
                    }`}
                  >
                    {t(`skills.${skill.level}`)}
                  </span>
                </div>
                <div className="h-2 w-full bg-[var(--border)]/40 rounded-full overflow-hidden mb-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: isConfident ? '92%' : '58%',
                      transition: { duration: 1, delay: i * 0.08, ease: 'easeOut' },
                    }}
                    className="h-full bg-[var(--accent)] rounded-full shadow-[0_0_15px_rgba(99,102,241,0.4)]"
                  />
                </div>
                <span className="text-xs text-[var(--text-muted)]">
                  {isConfident ? 'Работаю уверенно' : 'Изучаю в данный момент'}
                </span>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-12 flex items-center justify-between pt-6 border-t border-[var(--border)]/40">
          <span className="text-sm text-[var(--text-muted)]">
            {t('skills.confident')} — уверенное владение
          </span>
          <span className="text-sm text-[var(--text-muted)]">
            {t('skills.learning')} — активное изучение
          </span>
        </div>
      </div>
    </section>
  )
}
