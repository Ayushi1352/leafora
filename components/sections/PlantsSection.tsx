import type { PlantsData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlantGrid } from "@/components/sections/PlantGrid";

/** On warm sand: the heading centred, then the plant cards (photo on the left, details on the right), three per row */
export const PlantsSection = ({ data }: { data?: PlantsData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className="bg-[var(--color-bg-tint)] scroll-mt-16 lg:scroll-mt-[5.5rem] py-[var(--section-gap)]">
      <div className="px-4 sm:px-6 md:px-8 lg:px-[7rem]">
        <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} align="center" />
        <PlantGrid data={data} />
      </div>
    </section>
  );
};
