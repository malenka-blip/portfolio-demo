import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./FormField";

const description = `
Текстове поле з підписом над ним: ім'я, пошта, телефон у формі «Обговорити проєкт».

### Параметри

| Пропс | Тип | За замовчуванням | Що робить |
| --- | --- | --- | --- |
| \`label\` | текст | — | Підпис над полем, обов'язковий |
| \`type\` | \`text\` \\| \`email\` \\| \`tel\` | \`text\` | Тип поля |
| \`defaultValue\` | текст | — | Початкове значення; якщо задано, поле заповнене |
| \`placeholder\` | текст | — | Підказка в порожньому полі |
| \`error\` | так / ні | ні | Стан помилки |
| \`errorMessage\` | текст | — | Текст помилки під полем |
| \`disabled\` | так / ні | ні | Вимикає поле |

Решта атрибутів поля (\`name\`, \`required\`, \`autoComplete\`, \`onChange\` тощо) передаються як є. \`id\` створюється сам, якщо його не передати.

### Варіанти і стани

- **default** — заливка \`surface\`, межа \`ink-muted\` (на \`canvas\` 8,32:1, на \`surface\` 6,56:1), текст \`ink\` (12,04:1), підказка \`ink-muted\` (6,56:1).
- **hover** — межа стає \`ink\`.
- **focus** — тільки з клавіатури чи кліком у поле: контур \`ink\` з відступом від поля (на \`canvas\` 15,26:1).
- **заповнене** — у полі значення кольору \`ink\`. У Storybook перемикається через \`defaultValue\`.
- **помилка** — межа \`danger\`, під полем іконка й текст помилки \`text-caption\` кольору \`danger\` (на \`canvas\` 6,55:1). Поле отримує \`aria-invalid\`, текст помилки зв'язаний з полем через \`aria-describedby\`. Для програм читання екрана перед текстом є прихований префікс «Помилка:».
- **disabled** — атрибут \`disabled\`: поле не змінюється й пропускається клавішею Tab. Межа \`line\`, заливка \`canvas\`, підпис і текст \`ink-muted\`. Помилка у вимкненому полі не показується.

Підпис завжди над полем, між ними й текстом помилки відступ 2 (крок системи). Відступи всередині поля: 4 по боках, 3 зверху й знизу.

### Токени

Кольори \`surface\`, \`canvas\`, \`ink\`, \`ink-muted\`, \`line\`, \`danger\`; текст \`text-body\`, \`text-caption\`; шрифт \`font-sans\`; кути \`rounded-control\`; відступи кроками 2, 3, 4.

### Коли використовувати

- Короткі текстові відповіді в одному рядку: ім'я, пошта, телефон, посилання.
- Кожне поле з власним підписом, навіть якщо є \`placeholder\`.

### Коли не використовувати

- Для довгого тексту («Розкажіть про проєкт») потрібне багаторядкове поле: це окремий компонент.
- Для вибору з готових варіантів — список чи перемикачі, а не текстове поле.
- Не показуй помилку без тексту: передавай \`errorMessage\`, щоб людина знала, що виправити.

### Як брати в код

\`\`\`tsx
import { FormField } from "@/components/FormField/FormField";

<FormField label="Ваше ім'я" name="name" autoComplete="name" />
<FormField label="Пошта" type="email" name="email" error errorMessage="Вкажіть пошту у форматі name@example.com" />
<FormField label="Telegram" name="telegram" disabled />
\`\`\`
`;

const meta = {
  title: "Components/FormField",
  component: FormField,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    label: { control: "text" },
    type: { control: "select", options: ["text", "email", "tel"] },
    defaultValue: { control: "text" },
    placeholder: { control: "text" },
    error: { control: "boolean" },
    errorMessage: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "Пошта",
    type: "email",
    defaultValue: "",
    placeholder: "name@example.com",
    error: false,
    errorMessage: "Вкажіть пошту у форматі name@example.com",
    disabled: false,
  },
  render: (args) => <FormField key={args.defaultValue} {...args} />,
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
