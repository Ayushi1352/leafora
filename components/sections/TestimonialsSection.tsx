import Image from "next/image";
import type {
  ServiceItem,
  TestimonialItem,
  TestimonialsData,
} from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionTitle } from "@/components/ui/SectionHeading";
import {
  scrollMargin,
  sectionSpace,
  sidePadding,
} from "@/components/ui/sectionSpace";
import { fill } from "@/components/ui/text";

/** A row of amber stars */
const Stars = ({
  count,
  label,
  className,
}: {
  count: number;
  label: string;
  className: string;
}) => (
  <span
    role="img"
    aria-label={label}
    className="flex gap-0.5 text-[var(--color-amber)] lg:gap-[0.3rem]"
  >
    {Array.from({ length: count }, (_, n) => (
      <Icon key={n} name="FaStar" className={className} />
    ))}
  </span>
);

type ReviewProps = {
  item: TestimonialItem;
  data: TestimonialsData;
  service?: ServiceItem;
};

/**
 * One review: the stars and a quote mark, the review, then (after a thin line) the round photo, the name, the
 * town and, under them, the service they booked on a small chip. White; on hover the card turns green with white text.
 */
const Review = ({ item, data, service }: ReviewProps) => (
  <figure className="group flex h-full flex-col rounded-[1.5rem] border border-[var(--color-border)] bg-[var(--color-white)] p-6 transition-colors duration-500 hover:border-[var(--color-green)] hover:bg-[var(--color-green)] sm:p-7 lg:rounded-[1.9rem] lg:border-[0.0625rem] lg:p-[2.6rem]">
    <div className="flex items-center justify-between">
      <Stars
        count={item.stars}
        label={fill(data.ratingLabel, { stars: item.stars })}
        className="size-4 lg:size-[1.4rem]"
      />
      <Icon
        name="TbQuote"
        className="size-9 text-[var(--color-green-soft)] transition-colors duration-500 group-hover:text-[var(--color-green-light)] lg:size-[3.8rem]"
        strokeWidth={1.4}
      />
    </div>
    <blockquote className="mt-4 flex-1 font-sans text-[1rem] leading-[1.7] text-[var(--color-ink)] transition-colors duration-500 group-hover:text-[var(--color-white)] lg:mt-[1.6rem] lg:text-[1.4rem] lg:leading-[2.3rem]">
      “{item.quote}”
    </blockquote>
    <figcaption className="mt-6 flex items-center gap-3 border-t border-[var(--color-border)] pt-5 transition-colors duration-500 group-hover:border-[var(--color-white-12)] lg:mt-[2.4rem] lg:gap-[1.2rem] lg:border-t-[0.0625rem] lg:pt-[2rem]">
      <span className="relative block size-12 shrink-0 overflow-hidden rounded-full lg:size-[4.6rem]">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          quality={90}
          sizes="(min-width: 1920px) 74px, (min-width: 1024px) 4vw, 3rem"
          className="object-cover"
        />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-[1.02rem] font-semibold tracking-[-0.015em] text-[var(--color-ink)] transition-colors duration-500 group-hover:text-[var(--color-white)] lg:text-[1.5rem]">
          {item.name}
        </span>
        <span className="block font-sans text-[0.82rem] text-[var(--color-text-muted)] transition-colors duration-500 group-hover:text-[var(--color-white-70)] lg:text-[1.15rem]">
          {item.role}
        </span>
        {service && (
          <span className="mt-2 inline-block rounded-full bg-[var(--color-clay-soft)] px-2.5 py-1 font-sans text-[0.72rem] font-bold text-[var(--color-clay)] transition-colors duration-500 group-hover:bg-[var(--color-white)] group-hover:text-[var(--color-green)] lg:mt-[0.8rem] lg:px-[1rem] lg:py-[0.4rem] lg:text-[1rem]">
            {data.serviceLabel}: {service.title}
          </span>
        )}
      </span>
    </figcaption>
  </figure>
);

/**
 * On cream. The heading on the left, then the three white reviews side by side, each turning green on hover (from 1024px up); tablets: the first across the full width and the other two side by side; phones: one under the other.
 * `services` gives each review the name of the service it booked.
 */
export const TestimonialsSection = ({
  data,
  services = [],
}: {
  data?: TestimonialsData;
  services?: ServiceItem[];
}) => {
  if (!data) return null;

  return (
    <section
      id={data.id}
      className={`bg-[var(--color-bg-main)] ${scrollMargin} ${sectionSpace}`}
    >
      <div className={sidePadding}>
        <SectionTitle data={data} breakAccent />

        <ul className="mt-8 grid gap-4 sm:gap-5 md:grid-cols-2 lg:mt-[3.6rem] lg:grid-cols-3 lg:gap-[2.4rem]">
          {data.items.map((item, index) => (
            <li
              key={item.id}
              data-reveal
              data-reveal-delay={index * 90}
              className={index === 0 ? "md:col-span-2 lg:col-span-1" : ""}
            >
              <Review
                item={item}
                data={data}
                service={services.find(
                  (service) => service.id === item.serviceId,
                )}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
