import Image from "next/image";
import collage from "@/assets/hero-collage.png";
import portrait from "@/assets/hero-portrait.png";
import { Button } from "@/components/Button/Button";
import { SiteHeader } from "@/components/SiteHeader/SiteHeader";

/*
 * Перший екран повторює макет старого проєкту (рамка 1440 × 1024 у Figma).
 * Від брейкпоінта lg картинки й текст розставлені частками цієї рамки:
 * left-693/1440 означає «693 px з 1440», top-195/1024 — «195 px з 1024».
 * Ширше за 1440 рамка стоїть по центру, вужче — пропорційно стискається.
 * Ці частки — підгонка під макет, а не токени.
 */
export default function Home() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-linear-to-b from-surface to-canvas">
      <div className="px-4 pt-6 md:px-8 lg:absolute lg:inset-x-0 lg:top-6 lg:z-20 lg:pt-0">
        <SiteHeader />
      </div>

      <main>
        <section
          aria-labelledby="hero-title"
          className="relative mx-auto flex w-full max-w-360 flex-col gap-6 px-4 pt-8 md:px-8 lg:block lg:h-256 lg:p-0"
        >
          {/* Колаж праворуч: декоративний, приглушений */}
          <Image
            src={collage}
            alt=""
            aria-hidden="true"
            loading="eager"
            sizes="(min-width: 1024px) 62vw, 70vw"
            className="pointer-events-none absolute left-2/5 top-0 -z-10 aspect-collage w-7/10 object-cover opacity-30 lg:-top-30/1024 lg:left-969/1440 lg:w-893/1440"
          />

          <div className="relative z-10 order-1 flex flex-col gap-6 lg:absolute lg:top-195/1024 lg:bottom-345/1024 lg:left-693/1440 lg:w-716/1440">
            <h1 id="hero-title" className="text-heading text-ink md:text-display">
              Допоможу зробити простий і&nbsp;зручний сайт для вашого&nbsp;бізнесу
            </h1>
            <p className="text-body text-ink-muted md:text-lead">
              Від першої розмови до готового макета у Figma.
              <br className="hidden md:inline" /> Допомагаю власникам бізнесу, майстрам і студіям.
            </p>
            <div className="flex flex-wrap gap-4 pt-6 md:gap-8 lg:mt-auto lg:pt-0">
              <Button href="#contacts" size="lg">
                Обговорити проєкт
              </Button>
              <Button href="#works" size="lg" variant="secondary">
                Дивитися роботи
              </Button>
            </div>
          </div>

          {/* Портрет: на вузькому екрані під текстом і ширший за екран, як у старому проєкті */}
          <Image
            src={portrait}
            alt="Альона, UI/UX-дизайнерка"
            preload
            sizes="(min-width: 1024px) 96vw, 130vw"
            className="pointer-events-none order-2 aspect-portrait w-13/10 max-w-none -translate-x-5/26 object-cover lg:absolute lg:top-69/1024 lg:-left-323/1440 lg:w-1374/1440 lg:translate-x-0"
          />
        </section>
      </main>
    </div>
  );
}
