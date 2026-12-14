# Портфолио Junior Frontend Developer — Зырянов Артем Владимирович

Персональный сайт-визитка с моушн-дизайном на **React + Vite + TypeScript + Tailwind CSS + Framer Motion + i18next** (RU/EN).

## Демо
- Локально: `http://localhost:5173` после запуска (см. ниже).

## Стек

| Инструмент | Назначение |
|------------|------------|
| React 18 + TypeScript | Интерфейс и типизация |
| Vite | Сборка и dev-сервер |
| Tailwind CSS | Стили (CSS-переменные + класс `.dark` для тем) |
| Framer Motion | Анимации (появление при скролле, ховеры, курсор) |
| react-i18next / i18next | Двуязычность (RU/EN) |
| Lucide React | Иконки |
| Google Fonts | Inter (текст) + Space Grotesk (заголовки) |

## Структура проекта

```
portfolio/
├── public/
│   ├── favicon.svg          # Фавиконка (SVG, инициалы АЗ)
│   ├── robots.txt           # Для поисковиков
│   ├── sitemap.xml          # Карта сайта (SEO)
│   └── _redirects           # SPA-фолбэк для Netlify
├── src/
│   ├── main.tsx             # Точка входа React
│   ├── App.tsx              # Главный компонент, сборка секций
│   ├── index.css            # Tailwind + CSS-переменные тем + анимации
│   ├── i18n.ts              # Конфигурация i18next (RU/EN)
│   ├── hooks/
│   │   └── useTheme.ts      # Тёмная/светлая тема (localStorage + системная)
│   ├── types/index.ts       # Типы Skill / Project
│   ├── locales/
│   │   ├── ru.json          # Русские строки
│   │   └── en.json          # Английские строки
│   ├── components/
│   │   ├── Avatar.tsx       # Плейсхолдер аватара с инициалами «АЗ»
│   │   ├── FloatingControls.tsx # Плавающий блок переключателей темы/языка
│   │   ├── ui/
│   │   │   ├── Cursor.tsx   # Кастомный курсор (только десктоп)
│   │   │   ├── LangToggle.tsx   # Переключатель языка RU/EN
│   │   │   └── ThemeToggle.tsx  # Переключатель темы тёмный/светлый
│   │   ├── layout/
│   │   │   └── Navbar.tsx   # Навигация (липкая, адаптивная)
│   │   └── sections/
│   │       ├── Hero.tsx     # Герой-блок: имя, роль, слоган, CTA
│   │       ├── About.tsx    # Обо мне: путь в IT, что ищу
│   │       ├── Skills.tsx   # Стек с уровнями уверенно / изучаю
│   │       ├── Projects.tsx # Сетка карточек проектов (временные карточки без ссылок)
│   │       ├── Education.tsx# Образование и путь (без секции Experience)
│   │       └── Contact.tsx  # Прямые ссылки: Telegram, GitHub
├── index.html               # HTML с мета-тегами SEO и Open Graph
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
└── README.md
```

Секции по порядку: **Hero → About → Skills → Projects → Education & Path → Contact**.

## Дизайн

- Палитра задаётся CSS-переменными в `src/index.css` и переключается через класс `.dark` на `<html>`.
- Тёмная: фон `#0A0A0B`, поверхность `#141416`, текст `#EDEDED`, акцент `#6366F1`.
- Светлая: фон `#FAFAFA`, поверхность `#FFFFFF`, текст `#0A0A0B`, акцент `#6366F1`.
- Шрифты: Inter (текст) + Space Grotesk (заголовки) — подключены через Google Fonts.
- Стеклянные поверхности (`backdrop-blur`), мягкие тени, акцентные линии, много воздуха.
- Анимации (сдержанно): fade + slide-up при скролле, ховер-подъём карточек, появление текста в Hero (typewriter по буквам), плавный скролл, деликатный градиентный фон, кастомный курсор на десктопе.
- `prefers-reduced-motion` — анимации отключаются/упрощаются.
- localStorage запоминает выбор темы и языка; при первом заходе учитывается системная тема.

## Как запустить локально

```bash
# Перейдите в папку проекта
cd portfolio

# Установите зависимости
npm install

# Запустите dev-сервер (http://localhost:5173)
npm run dev

# Сборка для продакшена
npm run build

# Предпросмотр сборки локально
npm run preview
```

## Как задеплоить

### Вариант 1: GitHub Pages

1. Создайте репозиторий на GitHub, например `portfolio`, и отправьте код:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/USERNAME/portfolio.git
   git push -u origin main
   ```
2. В `vite.config.ts` смените `base` на имя репозитория:
   ```ts
   base: '/portfolio/',
   ```
   (Если GitHub Pages подключён как пользовательский/организационный сайт `USERNAME.github.io`, оставьте `base: '/'`.)

3. Соберите проект:
   ```bash
   npm run build
   ```
   Готовые файлы окажутся в папке `dist/`.

4. Залейте содержимое `dist/` в ветку `gh-pages` (проще всего через GitHub Actions — ниже пример workflow `.github/workflows/deploy.yml`):

   ```yaml
   name: Deploy to GitHub Pages
   on:
     push:
       branches: [main]
   permissions:
     contents: read
     pages: write
     id-token: write
   concurrency:
     group: "pages"
     cancel-in-progress: false
   jobs:
     deploy:
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}
       runs-on: ubuntu-latest
       steps:
         - name: Checkout
           uses: actions/checkout@v4
         - name: Setup Node
           uses: actions/setup-node@v4
           with:
             node-version: 20
             cache: 'npm'
         - name: Install dependencies
           run: npm ci
         - name: Build
           run: npm run build
         - name: Upload artifact
           uses: actions/upload-pages-artifact@v3
           with:
             path: ./dist
         - name: Deploy to GitHub Pages
           id: deployment
           uses: actions/deploy-pages@v4
   ```

5. В настройках репозитория (Settings → Pages) выберите источник `GitHub Pages Actions`. Сайт будет доступен по адресу `https://USERNAME.github.io/portfolio/`.

### Вариант 2: Netlify

**Через панель Netlify (рекомендуется):**
1. Загрузите код в репозиторий GitHub.
2. Зайдите на [netlify.com](https://netlify.com) → "Add new site" → "Import an existing project" → выберите репозиторий.
3. Настройте сборку:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Base directory: `portfolio` (если репозиторий содержит несколько проектов и папка portfolio не в корне)
4. Нажмите "Deploy site".

**Через Netlify CLI:**
```bash
npm install -g netlify-cli
cd portfolio
npm run build
netlify deploy --dir=dist --prod
```

Файл `public/_redirects` уже настроен для SPA-фолбэка (любой путь отдаёт `index.html`), так что перезагрузка страницы по прямой ссылке будет работать.

### Проверка перед деплоем
- Убедитесь, что в `public/sitemap.xml` и `public/robots.txt` указан ваш реальный домен вместо `your-domain.com`.
- Проверьте сборку локально: `npm run build && npm run preview`.

## Доступность (a11y)

- Семантические теги (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`).
- Атрибуты `aria-label` / `aria-pressed` на переключателях темы и языка.
- `focus-visible` обводка для фокусируемых элементов.
- Атрибут `lang` у `<html>` синхронизируется с выбранным языком i18next.
- `alt` у изображений; `loading="lazy"` на скриншотах проектов.
- Ссылка «Перейти к контактам» для навигации с клавиатуры.

## Проекты (временные)

В `src/components/sections/Projects.tsx` уже добавлены 6 временных карточек (интернет-магазин, дашборд аналитики, лендинг агентства, менеджер задач, трекер привычек, портфолио-шаблон) со стеком и описанием. Ссылки намеренно ведут на `#` (кнопка «Скоро»), так как реальные репозитории ещё не привязаны.

Перед использованием замените их на реальные проекты из `github.com/haruki159`.

## TODO перед использованием

1. Замените `your-domain.com` на ваш домен в `public/sitemap.xml` и `public/robots.txt`.
2. Заполните реальные проекты в `src/components/sections/Projects.tsx` (ссылки, скриншоты, описание).
3. При необходимости замените `https://t.me/zyryanov210` и `https://github.com/haruki159` на ваши актуальные ссылки.
