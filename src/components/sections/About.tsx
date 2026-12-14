import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

interface Fact {
  number: string
  label: string
}

const FACTS: Fact[] = [
  { number: '4+', label: 'лет в IT' },
  { number: '6+', label: 'навыков в стеке' },
  { number: '1', label: 'цель — первая работа junior/mid' },
]

export function About() {
  const { t } = useTranslation()

  return (
    <section id="about" className="section-pad" aria-labelledby="about-heading">
      <div className="container-max">
        <div className="section-header">
          <motion.h2
            id="about-heading"
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {t('about.title')}
          </motion.h2>
          <div className="accent-line" />
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          <motion.div
            lg:col-span={7}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-lg text-[var(--text)]/80 leading-relaxed">
              {t('about.text1')}
            </p>
            <p className="text-lg text-[var(--text)]/80 leading-relaxed">
              {t('about.text2')}
            </p>
            <div className="pt-4 border-t border-[var(--border)]/40">
              <h3 className="font-heading font-semibold text-[var(--text)] mb-3">
                {t('about.looking')}
              </h3>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                <span className="font-medium text-[var(--text)]">{t('about.roleLooking')}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            lg:col-span={5}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4"
          >
            {FACTS.map((fact) => (
              <motion.div
                key={fact.number}
                whileHover={{ y: -4 }}
                className="glass rounded-2xl p-5"
              >
                <div className="flex items-baseline gap-2">
                  <span className="font-heading text-3xl font-bold text-[var(--accent)]">
                    {fact.number}
                  </span>
                  <span className="text-sm text-[var(--text-muted)]">{fact.label}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
