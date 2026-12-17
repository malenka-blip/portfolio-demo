import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "./Navigation";

const description = `
Головне меню сайту: Роботи, Про мене, Послуги, Контакти. Стоїть у шапці.

### Параметри

| Пропс | Тип | За замовчуванням | Що робить |
| --- | --- | --- | --- |
| \`items\` | список \`{ label, href }\` | сторінки з плану сайту | Пункти меню |
| \`activeHref\` | адреса | — | Поточна сторінка: цей пункт активний |
| \`label\` | текст | «Головне меню» | Назва меню для програм читання екрана |
| \`menuAlign\` | \`start\` \\| \`end\` | \`start\` | Від якого краю кнопки відкривається список на вузькому екрані |

### Варіанти і стани

Пункт меню:

- **default** — текст \`text-body\` кольору \`ink\` (на \`canvas\` 15,26:1, на \`surface\` 12,04:1).
- **hover** — під пунктом з'являється лінія \`ink-muted\`.
- **focus** — тільки з клавіатури (Tab): контур \`ink\` з відступом від пункту (на \`canvas\` 15,26:1).
- **активний** — лінія \`accent\` під пунктом (на \`canvas\` 4,35:1, на \`surface\` 3,43:1) і \`aria-current="page"\`. Під курсором лінія лишається \`accent\`.

Ширина екрана:

- **широкий екран** (від брейкпоінта \`md\`) — пункти в рядок з відступом 8 (крок системи).
- **вузький екран** — меню згортається в кнопку «Меню» (компонент Button, варіант \`secondary\`). Кнопка повідомляє, відкрите меню чи ні (\`aria-expanded\`). Відкритий список показується поверх контенту і не зсуває сторінку: заливка \`surface\`, рамка \`line\`, кути \`rounded-card\`. Список відкривається від лівого краю кнопки (\`menuAlign="start"\`) або від правого (\`menuAlign="end"\`, для меню праворуч у шапці). Меню закривається клавішею Escape (фокус повертається на кнопку), кліком поза меню або вибором пункту.

### Токени

Кольори \`ink\`, \`ink-muted\`, \`accent\`, \`surface\`, \`line\`; текст \`text-body\`; шрифт \`font-sans\`; кути \`rounded-card\` (список на вузькому екрані) і \`rounded-control\` (кнопка); відступи кроками 2, 4, 6, 8. Кнопка «Меню» — компонент Button з його токенами.

### Коли використовувати

- Один раз на сторінці, у шапці, для переходу між основними сторінками сайту.
- Передавай \`activeHref\` поточної сторінки, щоб людина бачила, де вона.

### Коли не використовувати

- Не для посилань усередині тексту чи на зовнішні сайти (Telegram, Behance): для них — звичайні посилання.
- Не додавай більше 5–6 пунктів: на вузькому екрані список стане задовгим.

### Як брати в код

\`\`\`tsx
import { Navigation } from "@/components/Navigation/Navigation";

<Navigation activeHref="/works" />
<Navigation activeHref="/works" menuAlign="end" /> // у шапці праворуч
\`\`\`

Вузький екран перевіряй кнопкою **Viewport** у тулбарі Storybook.
`;

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    activeHref: {
      control: {
        type: "select",
        labels: {
          "": "Жоден",
          "/works": "Роботи",
          "/about": "Про мене",
          "/services": "Послуги",
          "/contacts": "Контакти",
        },
      },
      options: ["", "/works", "/about", "/services", "/contacts"],
    },
    items: { control: false },
    label: { control: "text" },
    menuAlign: { control: "select", options: ["start", "end"] },
  },
  args: {
    activeHref: "/works",
    label: "Головне меню",
    menuAlign: "start",
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
