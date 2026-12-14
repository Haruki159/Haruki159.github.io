import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Send, Github } from 'lucide-react'
import { Avatar } from '@/components/Avatar'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

const typewriter = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
      delayChildren: 0.1,
      staggerChildren: 0.03,
    },
  },
}

const char = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0 },
}

export function Hero() {
  const { t } = useTranslation()
  const slogan = t('hero.slogan')

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 pt-20 pb-12 overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <motion.div
            initial={fadeUp.hidden}
            animate={fadeUp.visible}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/5 text-[var(--accent)] text-[11px] font-heading font-medium uppercase tracking-widest"
          >
            {t('hero.role')}
          </motion.div>

          <motion.h1
            id="hero-heading"
            initial={fadeUp.hidden}
            animate={fadeUp.visible}
            className="font-heading text-5xl md:text-7xl font-bold tracking-tight text-[var(--text)] leading-[1.1]"
          >
            {t('hero.name')}
          </motion.h1>

          <div className="w-20 h-1 bg-[var(--accent)] rounded-full" />

          <motion.p
            initial={typewriter.hidden}
            animate={typewriter.visible}
            className="text-xl md:text-2xl text-[var(--text)]/70 max-w-lg leading-relaxed mt-2"
          >
            {slogan.split('').map((ch, i) => (
              <motion.span
                key={i}
                initial={char.hidden}
                animate={char.visible}
                className="inline-block"
              >
                {ch}
              </motion.span>
            ))}
          </motion.p>

          <motion.div
            initial={fadeUp.hidden}
            animate={fadeUp.visible}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-4"
          >
            <a
              href="https://t.me/zyryanov210"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              {t('hero.telegram')}
            </a>
            <a
              href="https://github.com/haruki159"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              {t('hero.github')}
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex justify-center"
        >
          <div className="relative">
            <Avatar size={150} />
            <div className="absolute -bottom-3 -left-3 w-12 h-12 rounded-full bg-[var(--accent)] blur-2xl opacity-40 animate-pulse" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
