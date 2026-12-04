import type { FaqData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "@/components/sections/FaqAccordion";

/** On warm sand: the heading centred and the questions in one narrow centred column under it */
export const FaqSection = ({ data }: { data?: FaqData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className="bg-[var(--color-bg-tint)] scroll-mt-16 lg:scroll-mt-[5.5rem] py-[var(--section-gap)]">
      <div className="px-4 sm:px-6 md:px-8 lg:px-[7rem]">
        <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} align="center" />

        <div className="mx-auto mt-8 max-w-[52rem] lg:mt-[3.2rem] lg:max-w-[80rem]">
          <FaqAccordion items={data.items} />
        </div>
      </div>
    </section>
  );
};
