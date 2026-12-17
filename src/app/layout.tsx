import type { Metadata } from "next";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Альона — UI/UX-дизайнерка",
  description:
    "Зрозумілі сайти для малого бізнесу: від першої розмови до готового макета у Figma.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
