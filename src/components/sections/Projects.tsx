import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ExternalLink } from 'lucide-react'
import type { Project } from '@/types/index'

/* Временные карточки проектов. Реальные ссылки не добавляем — ведут на '#'. */
const PROJECTS: Project[] = [
  {
    title: 'Интернет-магазин',
    desc: 'Адаптивный интернет-магазин с каталогом товаров, корзиной и оформлением заказа.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    link: '#',
    image: 'https://placehold.co/600x400/png?text=E-commerce+Storefront',
    status: 'coming-soon',
  },
  {
    title: 'Дашборд аналитики',
    desc: 'Панель администратора с графиками продаж, статистикой пользователей и экспортом отчётов.',
    stack: ['React', 'TypeScript', 'Recharts', 'Tailwind CSS'],
    link: '#',
    image: 'https://placehold.co/600x400/png?text=Analytics+Dashboard',
    status: 'coming-soon',
  },
  {
    title: 'Лендинг агентства',
    desc: 'Стильный лендинг для креативного агентства с моушн-эффектами и секциями услуг.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Framer Motion'],
    link: '#',
    image: 'https://placehold.co/600x400/png?text=Agency+Landing',
    status: 'coming-soon',
  },
  {
    title: 'Менеджер задач',
    desc: 'Сервис для управления задачами с досками Kanban, дедлайнами и уведомлениями.',
    stack: ['React', 'TypeScript', 'Firebase', 'Tailwind CSS'],
    link: '#',
    image: 'https://placehold.co/600x400/png?text=Task+Manager',
    status: 'coming-soon',
  },
  {
    title: 'Трекер привычек',
    desc: 'Мобильное приложение для отслеживания привычек с календарём и статистикой.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    link: '#',
    image: 'https://placehold.co/600x400/png?text=Habit+Tracker',
    status: 'coming-soon',
  },
  {
    title: 'Портфолио-шаблон',
    desc: 'Универсальный шаблон портфолио для разработчиков с двумя темами и поддержкой i18n.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'i18next'],
    link: '#',
    image: 'https://placehold.co/600x400/png?text=Portfolio+Template',
    status: 'coming-soon',
  },
]

export function Projects() {
  const { t } = useTranslation()

  return (
    <section id="projects" className="section-pad" aria-labelledby="projects-heading">
      <div className="container-max">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-14">
          <div>
            <motion.h2
              id="projects-heading"
              className="section-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {t('projects.title')}
            </motion.h2>
            <div className="accent-line" />
          </div>
          <a
            href="https://github.com/haruki159"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
            {t('projects.allProjects')}
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -10 }}
              className="card-project"
            >
              <div className="card-project-image">
                <img src={project.image} alt={project.title} loading="lazy" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded border border-[var(--border)]/60 bg-[var(--surface)]/80 backdrop-blur text-[10px] uppercase font-bold text-[var(--text)]/60">
                  {project.status === 'coming-soon' ? 'Скоро' : 'Готово'}
                </span>
              </div>
              <h3 className="font-heading text-lg font-bold text-[var(--text)] mb-2 leading-tight">
                {project.title}
              </h3>
              <p className="text-sm text-[var(--text)]/60 leading-relaxed mb-5">
                {project.desc}
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {project.stack.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline disabled:opacity-50 disabled:pointer-events-none"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                Открыть на GitHub
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
