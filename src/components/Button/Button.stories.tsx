import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const description = `
Кнопка запускає дію на сторінці: «Обговорити проєкт», «Надіслати», «Дивитися роботи».

### Параметри

| Пропс | Тип | За замовчуванням | Що робить |
| --- | --- | --- | --- |
| \`children\` | текст | — | Напис на кнопці |
| \`variant\` | \`primary\` \\| \`secondary\` | \`primary\` | Вигляд кнопки |
| \`size\` | \`md\` \\| \`lg\` | \`md\` | Розмір |
| \`disabled\` | так / ні | ні | Вимикає кнопку, але лишає її у фокусі |
| \`disabledReason\` | текст | — | Пояснення під вимкненою кнопкою |
| \`href\` | адреса | — | Якщо задано, кнопка стає посиланням з тим самим виглядом |

Решта атрибутів кнопки (\`onClick\`, \`type\`, \`aria-label\` тощо) передаються як є. \`type\` за замовчуванням \`button\`.

### Варіанти і стани

- **primary** — основна дія. Заливка \`accent\`, текст \`on-accent\` (контраст 4,87:1). Під курсором заливка \`accent-hover\` (6,17:1).
- **secondary** — другорядна дія. Без заливки, межа \`ink-muted\` (на \`canvas\` 8,32:1, на \`surface\` 6,56:1), текст \`ink\`. Під курсором заливка \`surface\`.
- **focus** — тільки з клавіатури (Tab): контур \`ink\` з відступом від кнопки (на \`canvas\` 15,26:1, на \`surface\` 12,04:1).
- **посилання** — з \`href\` кнопка рендериться як \`<a>\` (посилання Next.js) з тим самим виглядом, станами hover і focus. Для переходу на сторінку чи до розділу.
- **disabled** — через \`aria-disabled\`, а не атрибут \`disabled\`: кнопка лишається у фокусі, клік нічого не робить. Заливка \`surface\` (лише в primary), межа \`line\`, текст \`ink-muted\`. Якщо передано \`disabledReason\`, під кнопкою з'являється пояснення (\`text-caption\`, \`ink-muted\`), зв'язане з кнопкою через \`aria-describedby\`. Вимкнена кнопка з \`href\` лишається \`<button>\` і нікуди не веде.
- **md** — текст \`text-body\`, відступи 6 по боках і 2 зверху й знизу (кроки системи).
- **lg** — текст \`text-lead\`, відступи 8 по боках і 4 зверху й знизу.

### Токени

Кольори \`accent\`, \`accent-hover\`, \`on-accent\`, \`ink\`, \`ink-muted\`, \`surface\`, \`line\`; текст \`text-body\`, \`text-lead\`, \`text-caption\`; шрифт \`font-sans\`; кути \`rounded-control\`; відступи кроками 2, 4, 6, 8.

### Коли використовувати

- **primary** — одна головна дія в блоці: «Обговорити проєкт», «Надіслати». Не більше однієї primary поруч.
- **secondary** — дія поруч із головною або менш важлива: «Дивитися роботи».
- **lg** — перший екран і великі заклики до дії; **md** — шапка, форми, картки.

### Коли не використовувати

- Не став \`href\` кнопці, яка запускає дію (надіслати форму, відкрити меню): для дії — \`<button>\` без \`href\`. І навпаки: для переходу передавай \`href\`, а не \`onClick\` з переходом.
- Для посилань усередині тексту — звичайне посилання, а не кнопка.
- Не вимикай кнопку без пояснення: передавай \`disabledReason\`, щоб людина розуміла, що зробити.

### Як брати в код

\`\`\`tsx
import { Button } from "@/components/Button/Button";

<Button variant="primary" size="lg">Обговорити проєкт</Button>
<Button variant="secondary">Дивитися роботи</Button>
<Button disabled disabledReason="Заповніть усі поля форми">Надіслати</Button>
<Button href="#works" variant="secondary">Дивитися роботи</Button>
\`\`\`
`;

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary"] },
    size: { control: "select", options: ["md", "lg"] },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
    href: { control: "text" },
    children: { control: "text" },
  },
  args: {
    children: "Обговорити проєкт",
    variant: "primary",
    size: "md",
    disabled: false,
    disabledReason: "Заповніть усі поля форми, щоб надіслати",
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
