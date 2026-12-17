import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/assets/work-cover-example.png";
import { WorkCard } from "./WorkCard";

const description = `
Картка роботи в списку кейсів: обкладинка, назва й короткий опис. Уся картка — одне посилання на сторінку кейсу.

### Параметри

| Пропс | Тип | За замовчуванням | Що робить |
| --- | --- | --- | --- |
| \`title\` | текст | — | Назва роботи |
| \`description\` | текст | — | Короткий опис задачі, одне-два речення |
| \`href\` | адреса | — | Сторінка кейсу, куди веде картка |
| \`image\` | імпортована картинка | — | Обкладинка з \`src/assets\` |
| \`imageAlt\` | текст | порожній | Опис обкладинки; порожній, якщо картинка лише декоративна |
| \`headingLevel\` | \`2\` \\| \`3\` | \`3\` | Рівень заголовка назви |

### Варіанти і стани

- **default** — заливка \`surface\`, рамка \`line\`, назва \`text-lead\` кольору \`ink\` (12,04:1), опис \`text-body\` кольору \`ink-muted\` (6,56:1).
- **hover** — рамка стає \`ink-muted\`, назва підкреслюється.
- **focus** — тільки з клавіатури (Tab): контур \`ink\` з відступом від картки (на \`canvas\` 15,26:1).
- Обкладинка завжди в пропорції \`aspect-cover\` і заповнює її, обрізаючи краї, якщо пропорції картинки інші.

Відступи тексту: 6 з усіх боків, 2 між назвою й описом (кроки системи).

### Токени

Кольори \`surface\`, \`canvas\` (фон під картинкою, поки вона вантажиться), \`line\`, \`ink\`, \`ink-muted\`; текст \`text-lead\`, \`text-body\`; шрифт \`font-sans\`; кути \`rounded-card\`; пропорція \`aspect-cover\`; відступи кроками 2 і 6.

### Коли використовувати

- У блоці «Вибрані роботи» на головній і на сторінці «Роботи»: по одній картці на кейс.
- Картки ставити в сітку з однаковою шириною колонок, щоб обкладинки були одного розміру.

### Коли не використовувати

- Не клади в картку кнопки чи інші посилання: уся картка вже посилання, вкладені елементи неможливо натиснути окремо.
- Для довгого тексту кейсу — сторінка кейсу, а не картка.

### Як брати в код

\`\`\`tsx
import { WorkCard } from "@/components/WorkCard/WorkCard";
import fitgroupCover from "@/assets/fitgroup-cover.png";

<WorkCard
  title="FitGroup"
  description="Сайт для мережі фітнес-клубів: структура й макет головної."
  href="/works/fitgroup"
  image={fitgroupCover}
/>
\`\`\`

Картинку клади в \`src/assets\` і імпортуй, а не бери з \`public\`.
`;

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  decorators: [
    (Story) => (
      <div className="grid grid-cols-3 gap-6">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    href: { control: "text" },
    imageAlt: { control: "text" },
    headingLevel: { control: "select", options: [2, 3] },
    image: { control: false },
  },
  args: {
    title: "FitGroup",
    description: "Сайт для мережі фітнес-клубів: структура й макет головної.",
    href: "/works/fitgroup",
    image: cover,
    imageAlt: "",
    headingLevel: 3,
  },
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
