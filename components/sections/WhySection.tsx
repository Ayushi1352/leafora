import Image from "next/image";
import type { WhyData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * On deep forest green, the page's one dark band, with a soft green glow in the top-right corner. From 1024px up the
 * greenhouse photo on the left, as tall as the text, with a frosted "98% still thriving" chip at its foot, and the
 * heading and the four reasons (two per row, each with a light green icon on a darker circle, split by thin lines) on
 * the right.
 * Tablets: the heading, the reasons two per row, then the photo; phones: one reason per row.
 */
export const WhySection = ({ data }: { data?: WhyData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className="relative isolate overflow-hidden bg-[var(--color-ink)] scroll-mt-16 lg:scroll-mt-[5.5rem] py-[var(--section-gap)]">
      <div
        aria-hidden="true"
        className="absolute -right-40 -top-40 -z-10 size-[30rem] rounded-full bg-[var(--color-shadow-green)] blur-3xl lg:-right-[16rem] lg:-top-[20rem] lg:size-[60rem] lg:blur-[8rem]"
      />
      <div className="grid gap-10 lg:grid-cols-[44rem_1fr] lg:gap-[7rem] px-4 sm:px-6 md:px-8 lg:px-[7rem]">
        <div className="min-w-0">
          <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} breakAccent tone="light" />

          <ul className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:mt-[2.8rem] lg:gap-x-[4rem]">
            {data.items.map((item, index) => (
              <li
                key={item.id}
                data-reveal
                data-reveal-delay={(index % 2) * 90}
                className="flex items-start gap-4 border-t border-[var(--color-ink-line)] py-5 lg:gap-[1.6rem] lg:border-t-[0.0625rem] lg:py-[1.8rem]"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-[var(--color-ink-line)] bg-[var(--color-ink-soft)] text-[var(--color-green-light)] lg:size-[4.6rem] lg:border-[0.0625rem]">
                  <Icon name={item.icon} className="size-6 lg:size-[2.2rem]" strokeWidth={1.7} />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[1.15rem] font-semibold tracking-[-0.01em] text-[var(--color-white)] lg:text-[1.8rem]">
                    {item.title}
                  </span>
                  <span className="mt-1.5 block font-sans text-[0.95rem] leading-[1.65] text-[var(--color-white-70)] lg:mt-[0.6rem] lg:text-[1.3rem] lg:leading-[2.05rem]">
                    {item.text}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div
          data-reveal
          className="relative mx-auto aspect-[5/6] lg:order-first w-full max-w-[30rem] overflow-hidden rounded-[1.5rem] sm:max-w-[34rem] lg:aspect-auto lg:h-full lg:max-w-none lg:rounded-[2rem]"
        >
          <Image
            src={data.image}
            alt={data.imageAlt}
            fill
            quality={90}
            sizes="(min-width: 1920px) 704px, (min-width: 1024px) 37vw, (min-width: 640px) 34rem, 92vw"
            className="object-cover"
          />
          <p className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-2xl bg-[var(--color-glass)] px-4 py-3 backdrop-blur-md sm:inset-x-4 sm:bottom-4 lg:inset-x-[2rem] lg:bottom-[2rem] lg:gap-[1.4rem] lg:rounded-[1.3rem] lg:px-[2rem] lg:py-[1.6rem]">
            <span className="font-display text-[2rem] font-semibold leading-none tracking-[-0.01em] text-[var(--color-green)] lg:text-[3.6rem]">
              {data.badge.value}
            </span>
            <span className="whitespace-pre-line font-sans text-[0.85rem] font-semibold leading-snug text-[var(--color-ink)] lg:text-[1.25rem]">
              {data.badge.label}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};
