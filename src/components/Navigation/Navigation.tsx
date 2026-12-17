"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/Button/Button";

export interface NavItem {
  /** Текст пункту меню. */
  label: string;
  /** Адреса сторінки. */
  href: string;
}

export const defaultNavItems: NavItem[] = [
  { label: "Роботи", href: "/works" },
  { label: "Про мене", href: "/about" },
  { label: "Послуги", href: "/services" },
  { label: "Контакти", href: "/contacts" },
];

export interface NavigationProps {
  /** Пункти меню. За замовчуванням — сторінки з плану сайту. */
  items?: NavItem[];
  /** Адреса поточної сторінки: цей пункт показується активним і отримує `aria-current="page"`. */
  activeHref?: string;
  /** Назва меню для програм читання екрана. */
  label?: string;
  /**
   * Від якого краю відкривається список на вузькому екрані: `start` — від лівого краю кнопки,
   * `end` — від правого (коли меню стоїть праворуч у шапці).
   */
  menuAlign?: "start" | "end";
}

const linkBase =
  "inline-flex border-b-2 py-2 font-sans text-body text-ink transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

function linkClasses(active: boolean) {
  return [linkBase, active ? "border-accent" : "border-transparent hover:border-ink-muted"].join(" ");
}

/**
 * Головне меню сайту. На широкому екрані пункти стоять у рядок; на вузькому меню згортається
 * в кнопку «Меню», а відкритий список показується поверх контенту й закривається клавішею Escape.
 */
export function Navigation({
  items = defaultNavItems,
  activeHref,
  label = "Головне меню",
  menuAlign = "start",
}: NavigationProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const baseId = useId();
  const buttonId = `${baseId}-button`;
  const panelId = `${baseId}-panel`;

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById(buttonId)?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, buttonId]);

  const renderItems = (layout: string) => (
    <ul className={layout}>
      {items.map((item) => {
        const active = item.href === activeHref;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={linkClasses(active)}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );

  return (
    <nav ref={rootRef} aria-label={label} className="relative font-sans">
      {/* Широкий екран: пункти в рядок */}
      <div className="hidden md:block">{renderItems("flex items-center gap-8")}</div>

      {/* Вузький екран: кнопка й список поверх контенту */}
      <div className="md:hidden">
        <Button
          id={buttonId}
          variant="secondary"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 fill-current">
            {open ? (
              <path d="M6.4 5 5 6.4 10.6 12 5 17.6 6.4 19l5.6-5.6 5.6 5.6 1.4-1.4-5.6-5.6L19 6.4 17.6 5 12 10.6 6.4 5Z" />
            ) : (
              <path d="M4 6h16v2H4V6Zm0 5h16v2H4v-2Zm0 5h16v2H4v-2Z" />
            )}
          </svg>
          Меню
        </Button>
        <div
          id={panelId}
          hidden={!open}
          className={[
            "absolute top-full z-10 mt-2 rounded-card border border-line bg-surface px-6 py-4",
            menuAlign === "end" ? "right-0" : "left-0",
          ].join(" ")}
        >
          {renderItems("flex flex-col gap-2")}
        </div>
      </div>
    </nav>
  );
}
