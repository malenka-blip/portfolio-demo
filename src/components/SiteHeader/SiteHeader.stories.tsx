import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SiteHeader } from "./SiteHeader";

const description = `
Шапка сайту: логотип, головне меню й кнопка «Написати». Стоїть угорі кожної сторінки.

### Параметри

| Пропс | Тип | За замовчуванням | Що робить |
| --- | --- | --- | --- |
| \`navItems\` | список \`{ label, href }\` | розділи головної: Послуги, Про мене, Роботи, Контакти | Пункти меню |
| \`activeHref\` | адреса | — | Активний пункт меню |
| \`ctaLabel\` | текст | «Написати» | Текст кнопки праворуч |
| \`ctaHref\` | адреса | \`#contacts\` | Куди веде кнопка праворуч |

### Варіанти і стани

- **логотип** — «AZ.» жирним і «design / UI·UX», колір \`ink-muted\` (на \`surface\` 6,56:1). Посилання на головну: видимий текст плюс прихований для програм читання екрана «— на головну»; фокус — контур \`ink\`.
- **меню** — компонент Navigation з \`menuAlign="end"\`: стани пунктів дивись у Components/Navigation.
- **кнопка** — компонент Button, варіант \`secondary\`, з \`href\` (посилання).
- **широкий екран** (від брейкпоінта \`md\`) — логотип \`text-lead\`, меню в рядок, кнопка видима.
- **вузький екран** — логотип \`text-body\`, меню згортається в кнопку «Меню» зі списком від правого краю, кнопка «Написати» ховається (пункт «Контакти» є в меню).

Вигляд: заливка \`surface\`, рамка \`line\`, кути \`rounded-card\`; відступи 4 по боках на вузькому екрані й 6 на широкому, 3 зверху й знизу, 8 між логотипом, меню й кнопкою.

### Токени

Кольори \`surface\`, \`line\`, \`ink-muted\`, \`ink\`; текст \`text-body\`, \`text-lead\`; шрифт \`font-sans\`; кути \`rounded-card\`; відступи кроками 3, 4, 6, 8. Плюс токени Navigation і Button.

### Коли використовувати

- Один раз на кожній сторінці, першим елементом.
- На головній — пункти з якорями розділів (за замовчуванням); на інших сторінках передай \`navItems\` з адресами сторінок і \`activeHref\` поточної.

### Коли не використовувати

- Не додавай у шапку другу кнопку чи пошук: вона й так тісна на вузькому екрані.

### Як брати в код

\`\`\`tsx
import { SiteHeader } from "@/components/SiteHeader/SiteHeader";

<SiteHeader />
<SiteHeader activeHref="#works" />
\`\`\`

Вузький екран перевіряй кнопкою **Viewport** у тулбарі Storybook.
`;

const meta = {
  title: "Components/SiteHeader",
  component: SiteHeader,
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
          "#services": "Послуги",
          "#about": "Про мене",
          "#works": "Роботи",
          "#contacts": "Контакти",
        },
      },
      options: ["", "#services", "#about", "#works", "#contacts"],
    },
    ctaLabel: { control: "text" },
    ctaHref: { control: "text" },
    navItems: { control: false },
  },
  args: {
    activeHref: "",
    ctaLabel: "Написати",
    ctaHref: "#contacts",
  },
} satisfies Meta<typeof SiteHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
