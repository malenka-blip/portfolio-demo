@AGENTS.md

# Сайт-портфоліо Альони

## Стек

- Next.js (App Router)
- TypeScript
- Tailwind CSS v4, головний файл стилів: `src/app/globals.css`
- Storybook (`@storybook/nextjs-vite`, аддони docs і a11y): `npm run storybook`, http://localhost:6006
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

- **Button** (`src/components/Button/Button.tsx`, Storybook: Components/Button). Варіанти `primary` (accent, текст on-accent) і `secondary` (без заливки, межа ink-muted); розміри `md` і `lg`; `disabled` через `aria-disabled` з поясненням `disabledReason` під кнопкою (`aria-describedby`); фокус — контур ink. Це `<button>` без `href`: для переходів потрібне окреме посилання.

## Правила

Заповнимо далі.

## Посилання

- Чернетка токенів: [docs/Токени — чернетка.md](docs/Токени%20—%20чернетка.md)
- План сайту: [docs/План сайту-портфоліо.md](docs/План%20сайту-портфоліо.md)
