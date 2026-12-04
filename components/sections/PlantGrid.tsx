"use client";

import Image from "next/image";
import type { PlantItem, PlantsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { choosePlant } from "@/components/ui/plantEvents";

/**
 * One plant as a white card: on the left half the photo (4:5, the photos' own shape, so no plant is cut; it zooms in a
 * little on hover) with its tag ("Bestseller", "Sale") on a terracotta pill in the corner; on the right the type in
 * small terracotta capitals, the serif name, the size, the light (a clay sun) and water (a green drop) it needs, and
 * the price (the old price struck through after it on offer) with a round green button (white with a green arrow on hover) that leads to the enquiry form
 * and picks the plant there.
 */
const PlantCard = ({
  item,
  data,
  category,
}: {
  item: PlantItem;
  data: PlantsData;
  category?: string;
}) => (
  <li
    data-reveal
    className="group grid grid-cols-2 overflow-hidden rounded-[1.25rem] bg-[var(--color-white)] shadow-[0_0.1rem_0.3rem_var(--color-shadow)] transition-shadow duration-500 hover:shadow-[0_2.4rem_4rem_-2.6rem_var(--color-shadow-strong)] lg:rounded-[1.6rem]"
  >
    <div className="relative aspect-[4/5] overflow-hidden bg-[var(--color-green-soft)]">
      <Image
        src={item.image}
        alt={item.imageAlt}
        fill
        quality={90}
        sizes="(min-width: 1920px) 270px, (min-width: 1024px) 15vw, (min-width: 640px) 23vw, 46vw"
        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
      />
      {item.tag && (
        <span className="absolute left-3 top-3 rounded-full bg-[var(--color-clay)] px-2.5 py-1 font-sans text-[0.62rem] font-bold uppercase tracking-[0.1em] text-[var(--color-white)] sm:text-[0.68rem] lg:left-[1.2rem] lg:top-[1.2rem] lg:px-[0.8rem] lg:py-[0.3rem] lg:text-[0.8rem]">
          {item.tag}
        </span>
      )}
    </div>

    <div className="flex min-w-0 flex-col justify-center p-4 sm:p-5 lg:p-[2rem]">
      <span className="block font-sans text-[0.62rem] font-bold uppercase tracking-[0.14em] text-[var(--color-clay)] sm:text-[0.68rem] lg:text-[0.85rem]">
        {category}
      </span>
      <h3 className="mt-1 font-display text-[1.2rem] font-semibold leading-tight text-[var(--color-ink)] sm:text-[1.35rem] lg:mt-[0.4rem] lg:text-[1.95rem]">
        {item.title}
      </h3>
      <p className="mt-1 font-sans text-[0.78rem] font-medium text-[var(--color-text-muted)] sm:text-[0.82rem] lg:mt-[0.3rem] lg:text-[1.1rem]">
        {item.size}
      </p>
      <p className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[0.75rem] font-medium text-[var(--color-text-soft)] sm:text-[0.8rem] lg:mt-[1rem] lg:flex-col lg:items-start lg:gap-y-[0.4rem] lg:text-[1.05rem]">
        <span className="inline-flex items-center gap-1 lg:gap-[0.5rem]">
          <Icon
            name="TbSun"
            className="size-3.5 shrink-0 text-[var(--color-clay)] lg:size-[1.35rem]"
            strokeWidth={1.9}
          />
          <span className="sr-only">{data.lightLabel}: </span>
          {item.light}
        </span>
        <span className="inline-flex items-center gap-1 lg:gap-[0.5rem]">
          <Icon
            name="TbDroplet"
            className="size-3.5 shrink-0 text-[var(--color-green)] lg:size-[1.35rem]"
            strokeWidth={1.9}
          />
          <span className="sr-only">{data.waterLabel}: </span>
          {item.water}
        </span>
      </p>
      <div className="mt-3 flex items-center justify-between gap-2 sm:mt-4 lg:mt-[1.4rem]">
        <p className="flex flex-wrap items-baseline gap-x-1.5 font-sans text-[1.05rem] font-extrabold text-[var(--color-ink)] sm:text-[1.15rem] lg:gap-x-[0.5rem] lg:text-[1.65rem]">
          {item.price}
          {item.oldPrice && (
            <del className="text-[0.75em] font-medium text-[var(--color-text-muted)]">
              {item.oldPrice}
            </del>
          )}
        </p>
        <a
          href={data.detailsUrl}
          onClick={() => choosePlant(item.title)}
          title={data.detailsText}
          className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-[var(--color-green)] bg-[var(--color-green)] text-[var(--color-white)] shadow-[0_0.6rem_1.2rem_-0.5rem_var(--color-shadow-green)] transition-[background-color,color,transform] duration-300 hover:rotate-45 hover:bg-[var(--color-white)] hover:text-[var(--color-green)] sm:size-10 lg:border-[0.125rem] lg:size-[3.4rem]"
        >
          <Icon
            name="TbArrowUpRight"
            className="size-4 lg:size-[1.4rem]"
            strokeWidth={2.2}
          />
          <span className="sr-only">
            {data.detailsText}: {item.title}
          </span>
        </a>
      </div>
    </div>
  </li>
);

/** The plant cards: three per row from 1024px up, two on tablets and one on phones */
export const PlantGrid = ({ data }: { data: PlantsData }) => (
  <ul className="mt-9 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-[4.4rem] lg:grid-cols-3 lg:gap-[2.4rem]">
    {data.items.map((item) => (
      <PlantCard
        key={item.id}
        item={item}
        data={data}
        category={
          data.categories.find((entry) => entry.id === item.category)?.title
        }
      />
    ))}
  </ul>
);
