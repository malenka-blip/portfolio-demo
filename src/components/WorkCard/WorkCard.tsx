import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

export interface WorkCardProps {
  /** Назва роботи. Вона ж — текст посилання для програм читання екрана. */
  title: string;
  /** Короткий опис задачі: одне-два речення. */
  description: string;
  /** Куди веде картка: сторінка кейсу. */
  href: string;
  /** Обкладинка, імпортована з `src/assets` (не з `public`). */
  image: StaticImageData;
  /**
   * Опис обкладинки. За замовчуванням порожній: картинка декоративна,
   * бо назва роботи вже стоїть у картці.
   */
  imageAlt?: string;
  /** Рівень заголовка назви: 2 — якщо картка стоїть одразу під заголовком сторінки, 3 — під заголовком секції. */
  headingLevel?: 2 | 3;
}

/**
 * Картка роботи для списку кейсів: обкладинка з пропорцією `aspect-cover`, назва й короткий опис.
 * Уся картка — одне посилання на сторінку кейсу.
 */
export function WorkCard({
  title,
  description,
  href,
  image,
  imageAlt = "",
  headingLevel = 3,
}: WorkCardProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <Link
      href={href}
      className={[
        "group flex flex-col overflow-hidden rounded-card border border-line bg-surface font-sans",
        "transition-colors hover:border-ink-muted",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
      ].join(" ")}
    >
      <div className="relative aspect-cover overflow-hidden bg-canvas">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col gap-2 p-6">
        <Heading className="text-lead text-ink group-hover:underline">{title}</Heading>
        <p className="text-body text-ink-muted">{description}</p>
      </div>
    </Link>
  );
}
