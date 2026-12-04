import Image from "next/image";
import type { ServicesData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * On cream: the centred heading, then the four services, four per row from 1024px up, two on tablets and one on
 * phones. Each is a white card: the photo (it zooms in a little on hover) with the price on a cream chip in its
 * corner, the green icon circle overlapping the photo's lower edge, then the serif title and the text.
 */
export const ServicesSection = ({ data }: { data?: ServicesData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className="bg-[var(--color-bg-main)] scroll-mt-16 lg:scroll-mt-[5.5rem] py-[var(--section-gap)]">
      <div className="px-4 sm:px-6 md:px-8 lg:px-[7rem]">
        <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} align="center" breakAccent />

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:mt-[4.4rem] lg:grid-cols-4 lg:gap-[2.4rem]">
          {data.items.map((item, index) => (
            <li
              key={item.id}
              data-reveal
              data-reveal-delay={index * 90}
              className="group flex flex-col rounded-[1.5rem] border border-[var(--color-border)] bg-[var(--color-white)] p-2 transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_2.4rem_4rem_-2.6rem_var(--color-shadow-strong)] lg:rounded-[2rem] lg:border-[0.0625rem] lg:p-[0.8rem]"
            >
              <div className="relative">
                <div className="relative aspect-[5/4] overflow-hidden rounded-[1.1rem] sm:aspect-[4/5] lg:rounded-[1.5rem]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    quality={90}
                    sizes="(min-width: 1920px) 400px, (min-width: 1024px) 21vw, (min-width: 640px) 46vw, 92vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-[var(--color-glass)] px-3 py-1.5 font-sans text-[0.78rem] font-bold text-[var(--color-ink)] backdrop-blur-md lg:right-[1.2rem] lg:top-[1.2rem] lg:px-[1.2rem] lg:py-[0.55rem] lg:text-[1.1rem]">
                    {item.price}
                  </span>
                </div>
                <span className="absolute -bottom-6 left-4 grid size-12 place-items-center rounded-full border-4 border-[var(--color-white)] bg-[var(--color-green)] text-[var(--color-white)] lg:-bottom-[2.6rem] lg:left-[1.8rem] lg:size-[5.2rem] lg:border-[0.4rem]">
                  <Icon name={item.icon} className="size-5 lg:size-[2.1rem]" strokeWidth={1.8} />
                </span>
              </div>
              <div className="px-3 pb-4 pt-9 lg:px-[1.6rem] lg:pb-[2rem] lg:pt-[3.8rem]">
                <h3 className="font-display text-[1.3rem] font-semibold leading-tight tracking-[-0.01em] text-[var(--color-ink)] lg:text-[2.1rem]">
                  {item.title}
                </h3>
                <p className="mt-2 font-sans text-[0.95rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[0.8rem] lg:text-[1.3rem] lg:leading-[2.05rem]">
                  {item.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
