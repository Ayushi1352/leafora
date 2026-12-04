import Image from "next/image";
import type { HeroData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize, outlineButtonClass } from "@/components/ui/buttonStyles";

/**
 * On warm sand. From 1024px up the text on the left: the label after a short clay line, the large serif title (the
 * second line in green italics), the text and the two buttons ("Shop Plants" in green, "Book a Free Visit" outlined).
 * On the right, exactly as tall as the text (so the hero ends at the buttons), two photos in leaf shapes (two opposite
 * corners rounded far more): the living room large on the left with a cream "Free delivery & potting" chip at its
 * foot, and on the right the plant of the month with its white card (name and price) under it. A soft pale green
 * circle sits behind the top right corner. Phones and tablets: the text first, the photos under it. The space under it
 * is the same as every section's (--section-gap).
 */
export const HeroSection = ({ data }: { data?: HeroData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className="relative isolate overflow-hidden bg-[var(--color-bg-tint)]">
      <div className="grid gap-12 pb-[var(--section-gap)] pt-28 sm:gap-14 sm:pt-36 lg:grid-cols-[1fr_46rem] lg:gap-[6rem] lg:pt-[12.5rem] px-4 sm:px-6 md:px-8 lg:px-[7rem]">
        <div data-reveal className="min-w-0 lg:self-center">
          <p className="flex items-center gap-3 font-sans text-[0.78rem] font-bold uppercase tracking-[0.18em] text-[var(--color-clay)] sm:text-[0.85rem] lg:gap-[1.2rem] lg:text-[1.15rem]">
            <span aria-hidden="true" className="h-0.5 w-8 rounded-full bg-[var(--color-clay)] lg:h-[0.15rem] lg:w-[3.6rem]" />
            {data.label}
          </p>
          <h1 className="mt-5 font-display text-[length:min(2.9rem,calc((100vw-2rem)/9))] font-medium leading-[1.06] tracking-[-0.03em] text-[var(--color-ink)] sm:text-[length:min(4.4rem,calc((100vw-4rem)/9))] lg:mt-[2rem] lg:text-[6rem] lg:leading-[6.7rem]">
            <span className="block">{data.titleTop}</span>
            <span className="block italic text-[var(--color-green)]">{data.titleAccent}</span>
          </h1>
          <p className="mt-5 max-w-[36rem] font-sans text-[1rem] leading-[1.7] text-[var(--color-text-soft)] sm:text-[1.1rem] lg:mt-[2.2rem] lg:max-w-[58rem] lg:text-[1.55rem] lg:leading-[2.55rem]">
            {data.description}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-[3rem] lg:gap-[1.2rem]">
            <a href={data.primaryButton.url} className={`${buttonClass} ${buttonSize}`}>
              {data.primaryButton.text}
              <Icon name="TbArrowRight" className={`${buttonArrow} size-5 lg:size-[1.6rem]`} strokeWidth={2.2} />
            </a>
            <a href={data.secondaryButton.url} className={`${outlineButtonClass} ${buttonSize}`}>
              {data.secondaryButton.text}
            </a>
          </div>
        </div>

        <div data-reveal className="relative grid h-[26rem] grid-cols-[1.25fr_1fr] gap-3 sm:h-[34rem] sm:gap-4 lg:h-full lg:min-h-[36rem] lg:gap-[1.6rem]">
          <div aria-hidden="true" className="absolute -right-[8%] -top-[10%] -z-10 aspect-square w-[45%] rounded-full bg-[var(--color-green-soft)]" />

          <div className="relative overflow-hidden rounded-[1.25rem] rounded-br-[5rem] rounded-tl-[5rem] shadow-[0_2.4rem_4rem_-2.4rem_var(--color-shadow-strong)] lg:rounded-[2rem] lg:rounded-br-[10rem] lg:rounded-tl-[10rem]">
            <Image
              src={data.image}
              alt={data.imageAlt}
              fill
              priority
              quality={90}
              sizes="(min-width: 1920px) 470px, (min-width: 1024px) 25vw, 55vw"
              className="object-cover"
            />
            <p className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-[var(--color-glass)] py-1.5 pl-1.5 pr-3 backdrop-blur-md sm:bottom-4 sm:left-4 lg:bottom-[2rem] lg:left-[2rem] lg:gap-[1rem] lg:py-[0.7rem] lg:pl-[0.7rem] lg:pr-[1.8rem]">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--color-clay)] text-[var(--color-white)] lg:size-[3.6rem]">
                <Icon name={data.badge.icon} className="size-4 lg:size-[1.8rem]" strokeWidth={1.8} />
              </span>
              <span className="whitespace-pre-line font-sans text-[0.68rem] font-bold leading-tight text-[var(--color-ink)] sm:text-[0.75rem] lg:text-[1.1rem]">
                {data.badge.label}
              </span>
            </p>
          </div>

          <div className="flex min-h-0 flex-col gap-3 sm:gap-4 lg:gap-[1.6rem]">
            <div className="relative min-h-0 flex-1 overflow-hidden rounded-[1.25rem] rounded-bl-[4rem] rounded-tr-[4rem] bg-[var(--color-green-soft)] shadow-[0_2.4rem_4rem_-2.4rem_var(--color-shadow-strong)] lg:rounded-[2rem] lg:rounded-bl-[8rem] lg:rounded-tr-[8rem]">
              <Image
                src={data.card.image}
                alt={data.card.imageAlt}
                fill
                quality={90}
                sizes="(min-width: 1920px) 380px, (min-width: 1024px) 20vw, 44vw"
                className="object-cover"
              />
            </div>
            <div className="rounded-[1.1rem] bg-[var(--color-white)] p-3 shadow-[0_1.8rem_3.2rem_-1.8rem_var(--color-shadow-strong)] sm:p-4 lg:rounded-[1.6rem] lg:px-[2rem] lg:py-[1.8rem]">
              <span className="flex items-center gap-1.5 font-sans text-[0.6rem] font-bold uppercase tracking-[0.12em] text-[var(--color-clay)] sm:text-[0.68rem] lg:gap-[0.6rem] lg:text-[0.95rem]">
                <Icon name="TbPlant" className="size-3.5 shrink-0 lg:size-[1.4rem]" strokeWidth={2} />
                {data.card.label}
              </span>
              <span className="mt-1 block font-display text-[0.95rem] font-semibold leading-tight text-[var(--color-ink)] sm:text-[1.15rem] lg:mt-[0.5rem] lg:text-[1.75rem]">
                {data.card.title}
              </span>
              <span className="mt-1 block font-sans text-[0.85rem] font-extrabold text-[var(--color-green)] sm:text-[0.95rem] lg:mt-[0.4rem] lg:text-[1.4rem]">
                {data.card.price}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
