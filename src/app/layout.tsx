import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Альона — UI/UX-дизайнерка",
  description:
    "Зрозумілі сайти для малого бізнесу: від першої розмови до готового макета у Figma.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}
