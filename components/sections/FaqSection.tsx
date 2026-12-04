import type { FaqData } from "@/types/templates.types";
import { SectionTitle } from "@/components/ui/SectionHeading";
import {
  scrollMargin,
  sectionSpace,
  sidePadding,
} from "@/components/ui/sectionSpace";
import { FaqAccordion } from "@/components/sections/FaqAccordion";

/** On warm sand: the heading centred and the questions in one narrow centred column under it */
export const FaqSection = ({ data }: { data?: FaqData }) => {
  if (!data) return null;

  return (
    <section
      id={data.id}
      className={`bg-[var(--color-bg-tint)] ${scrollMargin} ${sectionSpace}`}
    >
      <div className={sidePadding}>
        <SectionTitle data={data} align="center" />

        <div className="mx-auto mt-8 max-w-[52rem] lg:mt-[3.2rem] lg:max-w-[80rem]">
          <FaqAccordion items={data.items} />
        </div>
      </div>
    </section>
  );
};
