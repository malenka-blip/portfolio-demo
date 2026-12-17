"use client";

import Link from "next/link";
import { useId, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "md" | "lg";

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "disabled"> {
  /** Текст або вміст кнопки. */
  children: ReactNode;
  /**
   * Вигляд кнопки.
   * `primary` — основна дія на кольорі `accent`;
   * `secondary` — другорядна дія, без заливки, з межею `ink-muted`.
   */
  variant?: ButtonVariant;
  /** Розмір: `md` — звичайний (текст `text-body`), `lg` — великий (текст `text-lead`). */
  size?: ButtonSize;
  /**
   * Вимикає кнопку. Кнопка лишається у фокусі (через `aria-disabled`, а не атрибут `disabled`),
   * клік нічого не робить.
   */
  disabled?: boolean;
  /**
   * Пояснення, чому кнопка вимкнена. Показується під кнопкою, коли `disabled` увімкнено,
   * і зв'язується з нею через `aria-describedby`.
   */
  disabledReason?: string;
  /**
   * Адреса переходу. Якщо задана, кнопка стає посиланням (`<a>`) з тим самим виглядом:
   * для переходу на сторінку чи до розділу. Без `href` — звичайна `<button>` для дії.
   * Вимкнена кнопка (`disabled`) завжди лишається `<button>`, навіть з `href`.
   */
  href?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-control border font-sans transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

const sizes: Record<ButtonSize, string> = {
  md: "px-6 py-2 text-body",
  lg: "px-8 py-4 text-lead",
};

const variants: Record<ButtonVariant, { enabled: string; disabled: string }> = {
  primary: {
    enabled: "cursor-pointer border-transparent bg-accent text-on-accent hover:bg-accent-hover",
    disabled: "cursor-not-allowed border-line bg-surface text-ink-muted",
  },
  secondary: {
    enabled: "cursor-pointer border-ink-muted bg-transparent text-ink hover:bg-surface",
    disabled: "cursor-not-allowed border-line bg-transparent text-ink-muted",
  },
};

/**
 * Кнопка дизайн-системи: основна (`primary`) або другорядна (`secondary`) дія,
 * два розміри, прямі кути `rounded-control`.
 * Вимкнена кнопка лишається доступною з клавіатури й пояснює, чому вона вимкнена.
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  disabledReason,
  href,
  type = "button",
  className,
  onClick,
  "aria-describedby": ariaDescribedBy,
  ...rest
}: ButtonProps) {
  const reasonId = useId();
  const showReason = disabled && Boolean(disabledReason);
  const describedBy = [ariaDescribedBy, showReason ? reasonId : undefined]
    .filter(Boolean)
    .join(" ") || undefined;

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  const classes = [
    base,
    sizes[size],
    disabled ? variants[variant].disabled : variants[variant].enabled,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href && !disabled) {
    return (
      <Link
        href={href}
        id={rest.id}
        aria-label={rest["aria-label"]}
        aria-describedby={describedBy}
        className={classes}
      >
        {children}
      </Link>
    );
  }

  const button = (
    <button
      {...rest}
      type={type}
      className={classes}
      aria-disabled={disabled || undefined}
      aria-describedby={describedBy}
      onClick={handleClick}
    >
      {children}
    </button>
  );

  if (!showReason) return button;

  return (
    <span className="inline-flex flex-col items-start gap-2">
      {button}
      <span id={reasonId} className="text-caption text-ink-muted">
        {disabledReason}
      </span>
    </span>
  );
}
