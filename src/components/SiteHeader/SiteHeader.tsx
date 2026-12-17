import Link from "next/link";
import { Button } from "@/components/Button/Button";
import { Navigation, type NavItem } from "@/components/Navigation/Navigation";

/** Пункти меню першого екрана: розділи головної сторінки. */
export const homeNavItems: NavItem[] = [
  { label: "Послуги", href: "#services" },
  { label: "Про мене", href: "#about" },
  { label: "Роботи", href: "#works" },
  { label: "Контакти", href: "#contacts" },
];

export interface SiteHeaderProps {
  /** Пункти меню. За замовчуванням — розділи головної сторінки. */
  navItems?: NavItem[];
  /** Адреса активного пункту меню. */
  activeHref?: string;
  /** Текст кнопки праворуч. */
  ctaLabel?: string;
  /** Куди веде кнопка праворуч. */
  ctaHref?: string;
}

/**
 * Шапка сайту: логотип «AZ.design / UI·UX» (посилання на головну), меню й кнопка «Написати».
 * На вузькому екрані меню згортається в кнопку «Меню», а кнопка «Написати» ховається
 * (пункт «Контакти» є в меню).
 */
export function SiteHeader({
  navItems = homeNavItems,
  activeHref,
  ctaLabel = "Написати",
  ctaHref = "#contacts",
}: SiteHeaderProps) {
  return (
    <header className="relative z-20 flex items-center gap-8 rounded-card border border-line bg-surface px-4 py-3 font-sans md:px-6">
      <Link
        href="/"
        className="text-body text-ink-muted md:text-lead focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        <b>AZ.</b>design / UI·UX<span className="sr-only"> — на головну</span>
      </Link>
      <div className="ml-auto flex items-center gap-8">
        <Navigation items={navItems} activeHref={activeHref} menuAlign="end" />
        <div className="hidden md:block">
          <Button href={ctaHref} variant="secondary">
            {ctaLabel}
          </Button>
        </div>
      </div>
    </header>
  );
}
