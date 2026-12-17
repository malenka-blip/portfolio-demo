"use client";

import { useId, type InputHTMLAttributes } from "react";

export interface FormFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Підпис над полем. Обов'язковий: поле без підпису незрозуміле й недоступне. */
  label: string;
  /** Тип поля: звичайний текст, пошта чи телефон. */
  type?: "text" | "email" | "tel";
  /** Початкове значення. Якщо задано, поле показується заповненим. */
  defaultValue?: string;
  /** Підказка всередині порожнього поля. Не замінює підпис. */
  placeholder?: string;
  /** Стан помилки: межа поля й текст під ним кольору `danger`, іконка помилки. */
  error?: boolean;
  /** Текст помилки під полем. Показується, коли `error` увімкнено. */
  errorMessage?: string;
  /** Вимикає поле: його не можна змінити й у нього не можна перейти клавішею Tab. */
  disabled?: boolean;
}

/**
 * Текстове поле з підписом над ним. Межа `ink-muted`, прямі кути `rounded-control`,
 * помилка — кольором `danger` з іконкою й текстом під полем.
 */
export function FormField({
  label,
  type = "text",
  error = false,
  errorMessage,
  disabled = false,
  id,
  className,
  "aria-describedby": ariaDescribedBy,
  ...rest
}: FormFieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const showError = error && !disabled && Boolean(errorMessage);
  const describedBy =
    [ariaDescribedBy, showError ? errorId : undefined].filter(Boolean).join(" ") || undefined;

  const borderState = disabled
    ? "cursor-not-allowed border-line bg-canvas text-ink-muted"
    : error
      ? "border-danger bg-surface text-ink"
      : "border-ink-muted bg-surface text-ink hover:border-ink";

  const inputClasses = [
    "w-full rounded-control border px-4 py-3 font-sans text-body transition-colors",
    "placeholder:text-ink-muted",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
    borderState,
  ].join(" ");

  return (
    <div className={["flex flex-col gap-2", className].filter(Boolean).join(" ")}>
      <label
        htmlFor={inputId}
        className={["font-sans text-body", disabled ? "text-ink-muted" : "text-ink"].join(" ")}
      >
        {label}
      </label>
      <input
        {...rest}
        id={inputId}
        type={type}
        disabled={disabled}
        aria-invalid={(error && !disabled) || undefined}
        aria-describedby={describedBy}
        className={inputClasses}
      />
      {showError && (
        <p id={errorId} className="flex items-center gap-2 font-sans text-caption text-danger">
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="h-4 w-4 shrink-0 fill-current"
          >
            <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0Zm0 12.25a1 1 0 1 1 0-2 1 1 0 0 1 0 2ZM9 8.5H7V3.75h2V8.5Z" />
          </svg>
          <span className="sr-only">Помилка: </span>
          {errorMessage}
        </p>
      )}
    </div>
  );
}
