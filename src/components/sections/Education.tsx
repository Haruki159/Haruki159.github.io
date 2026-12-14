import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

interface EduItem {
  label: string
  text: string
}

const EDU: EduItem[] = [
  {
    label: 'education.diploma',
    text: 'Высшее образование, техническая специальность',
  },
  {
    label: 'education.selfStudy',
    text: 'React, TypeScript, Tailwind CSS, Framer Motion, Git, CI/CD, моушн-дизайн',
  },
  {
    label: 'education.itExperience',
    text: '4 года в разработке: бэкенд на C#, системное программирование на Rust, сейчас фронтенд',
  },
]

export function Education() {
  const { t } = useTranslation()

  return (
    <section id="education" className="section-pad" aria-labelledby="education-heading">
      <div className="container-max">
        <div className="section-header">
          <motion.h2
            id="education-heading"
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {t('education.title')}
          </motion.h2>
          <div className="accent-line" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {EDU.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm hover:shadow-md transition-all"
            >
              <div className="w-10 h-10 rounded-full border border-[var(--accent)]/50 bg-[var(--accent)]/5 text-[var(--accent)] flex items-center justify-center text-sm font-heading font-bold mb-4">
                {i + 1}
              </div>
              <h4 className="font-heading font-semibold text-[var(--text)] mb-2">
                {t(item.label)}
              </h4>
              <p className="text-sm text-[var(--text)]/70 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
