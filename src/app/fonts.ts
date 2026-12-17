import { Roboto } from "next/font/google";

/**
 * Шрифти сайту. Підключаються і в layout, і в Storybook (.storybook/preview.tsx),
 * щоб обидва бачили ту саму змінну шрифту.
 * Кирилиця обов'язкова: без неї українські літери показуються запасним шрифтом.
 */
export const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** Класи зі змінними всіх шрифтів: ставляться на <html> і на обгортку історій. */
export const fontVariables = roboto.variable;
