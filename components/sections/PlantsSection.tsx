import type { PlantsData } from "@/types/templates.types";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";
import { PlantGrid } from "@/components/sections/PlantGrid";

/** On warm sand: the heading centred, then the plant cards (photo on the left, details on the right), three per row */
export const PlantsSection = ({ data }: { data?: PlantsData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-tint)] ${scrollMargin} ${sectionSpace}`}>
      <div className={sidePadding}>
        <SectionTitle data={data} align="center" />
        <PlantGrid data={data} />
      </div>
    </section>
  );
};
