import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Send, Github } from 'lucide-react'

interface ContactItem {
  icon: React.ElementType
  label: string
  text: string
}

const CONTACTS: ContactItem[] = [
  {
    icon: Send,
    label: 'contact.telegram',
    text: '@zyryanov210',
  },
  {
    icon: Github,
    label: 'contact.github',
    text: 'haruki159',
  },
]

export function Contact() {
  const { t } = useTranslation()

  return (
    <section id="contact" className="section-pad" aria-labelledby="contact-heading">
      <div className="container-max">
        <motion.h2
          id="contact-heading"
          className="section-title mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {t('contact.title')}
        </motion.h2>

        <div className="grid sm:grid-cols-2 gap-6 max-w-xl mx-auto">
          {CONTACTS.map((contact, i) => (
            <motion.div
              key={contact.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ x: 6 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[var(--accent)]/10 flex items-center justify-center text-[var(--accent)] shrink-0">
                  <contact.icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-medium text-[var(--text)]">{t(contact.label)}</p>
                  <p className="text-sm text-[var(--text)]/50">{contact.text}</p>
                </div>
              </div>
              <a
                href="#"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline disabled:opacity-50 disabled:pointer-events-none"
              >
                <span className="text-muted-var opacity-20">→</span>
                Связаться
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
