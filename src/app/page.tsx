import Image from "next/image";
import collage from "@/assets/hero-collage.png";
import portrait from "@/assets/hero-portrait.png";
import { Button } from "@/components/Button/Button";
import { SiteHeader } from "@/components/SiteHeader/SiteHeader";

export default function Home() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-linear-to-b from-surface to-canvas">
      {/* Колаж праворуч: декоративний, приглушений */}
      <Image
        src={collage}
        alt=""
        aria-hidden="true"
        sizes="50vw"
        className="pointer-events-none absolute right-0 top-0 -z-10 hidden aspect-collage h-full w-auto translate-x-1/3 object-cover opacity-30 md:block"
      />

      <div className="px-4 pt-6 md:px-8">
        <SiteHeader />
      </div>

      <main>
        <section
          aria-labelledby="hero-title"
          className="grid items-center gap-8 px-4 py-8 md:grid-cols-2 md:px-8"
        >
          <div className="order-2 md:order-1">
            <Image
              src={portrait}
              alt="Альона, UI/UX-дизайнерка"
              preload
              sizes="(min-width: 768px) 50vw, 100vw"
              className="aspect-portrait h-auto w-full object-cover md:origin-right md:scale-150"
            />
          </div>

          <div className="relative z-10 order-1 flex flex-col gap-6 md:order-2">
            <h1 id="hero-title" className="text-heading text-ink md:text-display">
              Допоможу зробити простий і&nbsp;зручний сайт для вашого&nbsp;бізнесу
            </h1>
            <p className="text-body text-ink-muted md:text-lead">
              Від першої розмови до готового макета у Figma.
              <br className="hidden md:inline" /> Допомагаю власникам бізнесу, майстрам і студіям.
            </p>
            <div className="flex flex-wrap gap-4 pt-6 md:gap-8">
              <Button href="#contacts" size="lg">
                Обговорити проєкт
              </Button>
              <Button href="#works" size="lg" variant="secondary">
                Дивитися роботи
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
