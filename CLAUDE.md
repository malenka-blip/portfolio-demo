@AGENTS.md

# Сайт-портфоліо Альони

## Стек

- Next.js (App Router)
- TypeScript
- Tailwind CSS v4, головний файл стилів: `src/app/globals.css`
- Storybook (`@storybook/nextjs-vite`, аддони docs і a11y): `npm run storybook`, http://localhost:6006. Публікується разом із сайтом за адресою `/storybook`: `npm run build` спершу збирає Storybook у `public/storybook` (тека в `.gitignore`), потім сайт; `next.config.ts` переадресовує `/storybook` на `/storybook/index.html`. Теку `public` для Storybook вимкнено в `.storybook/vite.config.mts` (`publicDir: false`), інакше збірка падає з `ERR_FS_CP_EINVAL`.
- Шрифти: `src/app/fonts.ts` (Roboto, латиниця й кирилиця), підключено в layout і в `.storybook/preview.tsx`
- Хостинг: Vercel, проєкт `portfolio-demo`, підключений до GitHub-репозиторію `malenka-blip/portfolio-demo`

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт (Vercel автоматично деплоїть кожен пуш), тому перед кожним пушем питай мене.

## Токени

Єдине джерело значень — блок `@theme` у `src/app/globals.css`. Огляд: Storybook, сторінка Foundations/Tokens (`src/design-system/Tokens.mdx`). Стандартні палітра, шрифти, розміри тексту, радіуси й пропорції Tailwind скинуті.

- Кольори: `canvas`, `surface`, `line`, `accent`, `accent-hover`, `on-accent`, `ink`, `ink-muted`, `danger`.
- Шрифт: `font-sans` (Roboto).
- Текст: `text-caption`, `text-body`, `text-lead`, `text-heading`, `text-display` (з висотою рядка, трекінгом і жирністю).
- Радіуси: `rounded-control`, `rounded-card` (обидва прямі).
- Пропорції: `aspect-cover`, `aspect-portrait`, `aspect-collage`.
- Відступи: тільки кроки 2, 3, 4, 6, 8 (8, 12, 16, 24, 32 px).

Ще не вирішено: відступ 48px, відстань між секціями (96), ширина контенту (1376), мобільні розміри `lead` і `display`, тінь шапки.

## Компоненти

Кожен компонент лежить у `src/components/<Назва>/` разом з історією `<Назва>.stories.tsx` (одна історія з Controls і docs).

- **Button** (`src/components/Button/Button.tsx`, Storybook: Components/Button). Варіанти `primary` (accent, текст on-accent) і `secondary` (без заливки, межа ink-muted); розміри `md` і `lg`; `disabled` через `aria-disabled` з поясненням `disabledReason` під кнопкою (`aria-describedby`); фокус — контур ink. Без `href` це `<button>` для дії; з `href` — посилання (`<a>`) з тим самим виглядом, для переходів. Вимкнена кнопка завжди `<button>`.
- **FormField** (`src/components/FormField/FormField.tsx`, Storybook: Components/FormField). Текстове поле з підписом над ним: заливка surface, межа ink-muted, hover — межа ink, фокус — контур ink. Помилка: `error` + `errorMessage` (межа й текст danger, іконка, `aria-invalid`, `aria-describedby`). `disabled` — звичайний атрибут (поле не у фокусі). Типи `text`, `email`, `tel`; `defaultValue` робить поле заповненим.
- **WorkCard** (`src/components/WorkCard/WorkCard.tsx`, Storybook: Components/WorkCard). Картка кейсу: обкладинка `aspect-cover` (картинка імпортується з `src/assets`, не з `public`), назва `text-lead`, опис `text-body` ink-muted. Уся картка — одне посилання (`href`), тож без вкладених кнопок. Hover — рамка ink-muted і підкреслена назва, фокус — контур ink. Обкладинка `src/assets/work-cover-example.png` — тимчасова.
- **Navigation** (`src/components/Navigation/Navigation.tsx`, Storybook: Components/Navigation). Головне меню: Роботи, Про мене, Послуги, Контакти. `activeHref` — активний пункт (лінія accent, `aria-current="page"`); hover — лінія ink-muted, фокус — контур ink. Менше брейкпоінта `md` згортається в кнопку «Меню» (Button secondary): список поверх контенту, закривається Escape, кліком поза ним або вибором пункту. `menuAlign`: `start` (список від лівого краю кнопки) або `end` (від правого, для меню праворуч у шапці).
- **SiteHeader** (`src/components/SiteHeader/SiteHeader.tsx`, Storybook: Components/SiteHeader). Шапка: логотип «AZ.design / UI·UX» (посилання на головну), Navigation з `menuAlign="end"` і Button secondary «Написати» (`ctaHref`, за замовчуванням `#contacts`). Пункти за замовчуванням — якорі розділів головної (`homeNavItems`). Заливка surface, рамка line, rounded-card. На вузькому екрані кнопка «Написати» ховається.

## Сторінки

- **Головна** (`src/app/page.tsx`): перший екран як у старому проєкті (`../my-portfolio`) — градієнт surface → canvas, SiteHeader, заголовок `text-display` (на вузькому `text-heading`), підзаголовок `text-lead` (на вузькому `text-body`), кнопки «Обговорити проєкт» і «Дивитися роботи» (Button lg з `href`), портрет (`src/assets/hero-portrait.png`, `aspect-portrait`) і приглушений колаж (`src/assets/hero-collage.png`, `aspect-collage`). Розмір портрета й зсув колажу підігнано під старий макет трансформаціями (`scale-150`, `translate-x-1/3`), не токенами. Розділів #services, #about, #works, #contacts ще немає.

Відомо: Storybook не підхоплює класи з нових файлів, доки його не перезапустити.

## Правила

Заповнимо далі.

## Посилання

- Чернетка токенів: [docs/Токени — чернетка.md](docs/Токени%20—%20чернетка.md)
- План сайту: [docs/План сайту-портфоліо.md](docs/План%20сайту-портфоліо.md)
