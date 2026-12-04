import Image from "next/image";
import type { AboutData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * On cream. From 1024px up the text on the left and the photos on the right. The text: the heading, the two
 * promises (a green icon on a white circle, the title and the text). The photos:
 * the plant studio in a tall rounded frame on the right, hands planting seedlings in a smaller square over its
 * bottom-left corner (with a cream border, so it seems cut out of the first) and a forest green "2019 · Growing since"
 * chip with a terracotta dot over its top-left corner. The block is laid out in % of its own width, so it keeps its shape at every
 * size. Phones and tablets: the text first, the photos under it.
 */
export const AboutSection = ({ data }: { data?: AboutData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className="bg-[var(--color-bg-main)] scroll-mt-16 lg:scroll-mt-[5.5rem] py-[var(--section-gap)]">
      <div className="grid gap-12 lg:grid-cols-[1fr_40rem] lg:items-center lg:gap-[7rem] px-4 sm:px-6 md:px-8 lg:px-[7rem]">
        <div className="min-w-0">
          <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} breakAccent />

          <ul className="mt-8 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:mt-[3rem] lg:gap-[2.4rem]">
            {data.features.map((feature, index) => (
              <li key={feature.id} data-reveal data-reveal-delay={index * 90}>
                <span className="grid size-12 place-items-center rounded-full bg-[var(--color-white)] text-[var(--color-green)] shadow-[0_0.8rem_1.6rem_-1.2rem_var(--color-shadow-strong)] lg:size-[4.6rem]">
                  <Icon name={feature.icon} className="size-6 lg:size-[2.2rem]" strokeWidth={1.7} />
                </span>
                <span className="mt-4 block font-display text-[1.15rem] font-semibold tracking-[-0.01em] text-[var(--color-ink)] lg:mt-[1.4rem] lg:text-[1.8rem]">
                  {feature.title}
                </span>
                <span className="mt-1 block font-sans text-[0.95rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[0.5rem] lg:text-[1.35rem] lg:leading-[2.1rem]">
                  {feature.text}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className="relative mx-auto w-full max-w-[34rem] sm:max-w-[40rem] lg:max-w-none">
          <div className="relative mb-[10%] ml-auto aspect-[5/6] w-[80%] overflow-hidden rounded-[1.5rem] lg:rounded-[2rem]">
            <Image
              src={data.primaryImage}
              alt={data.primaryImageAlt}
              fill
              quality={90}
              sizes="(min-width: 1920px) 512px, (min-width: 1024px) 27vw, (min-width: 640px) 32rem, 78vw"
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-0 left-0 aspect-square w-[46%] overflow-hidden rounded-[1.5rem] border-[0.4rem] border-[var(--color-bg-main)] sm:border-[0.6rem] lg:rounded-[2rem] lg:border-[0.8rem]">
            <Image
              src={data.secondaryImage}
              alt={data.secondaryImageAlt}
              fill
              quality={90}
              sizes="(min-width: 1920px) 295px, (min-width: 1024px) 16vw, (min-width: 640px) 18rem, 44vw"
              className="object-cover"
            />
          </div>
          <p className="absolute left-[4%] top-[8%] flex items-center gap-2.5 rounded-2xl bg-[var(--color-ink)] px-3.5 py-2.5 text-[var(--color-white)] shadow-[0_1.4rem_2.8rem_-1.4rem_var(--color-shadow-strong)] sm:px-4 sm:py-3 lg:gap-[1rem] lg:rounded-[1.2rem] lg:px-[1.6rem] lg:py-[1.3rem]">
            <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-[var(--color-clay)] lg:size-[0.9rem]" />
            <span className="font-display text-[1.3rem] font-semibold leading-none tracking-[-0.01em] sm:text-[1.6rem] lg:text-[2.6rem]">
              {data.badge.value}
            </span>
            <span className="font-sans text-[0.75rem] font-semibold text-[var(--color-white-70)] sm:text-[0.85rem] lg:text-[1.15rem]">{data.badge.label}</span>
          </p>
        </div>
      </div>
    </section>
  );
};
