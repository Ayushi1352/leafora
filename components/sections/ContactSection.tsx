import type {
  CompanyData,
  ContactData,
  EnquiryFormData,
  PlantItem,
  ServiceItem,
} from "@/types/templates.types";
import { SectionTitle } from "@/components/ui/SectionHeading";
import {
  scrollMargin,
  sectionSpace,
  sidePadding,
} from "@/components/ui/sectionSpace";
import { Icon } from "@/components/ui/Icon";
import { external } from "@/components/ui/links";
import { EnquiryForm } from "@/components/sections/EnquiryForm";

/**
 * On cream. On the left the heading, then "Visit or reach us" and the phone, e-mail, nursery address and opening
 * hours as four small white cards, two by two (a green icon on a pale green circle, the title, the value and, for the
 * links, an arrow in the corner that turns green on hover). On the right a white card with a soft shadow: the form's
 * title, a short line and the visit form; `services` fills its "Service" list and `plants` its "Plant" list. From
 * 1024px up both columns are exactly as tall as each other: the cards grow to end level with the form.
 * Phones and tablets: the heading and details first (the cards two by two from 640px), the form under them.
 */
export const ContactSection = ({
  data,
  form,
  services = [],
  plants = [],
  company,
}: {
  data?: ContactData;
  form?: EnquiryFormData;
  services?: ServiceItem[];
  plants?: PlantItem[];
  company: CompanyData;
}) => {
  if (!data) return null;

  return (
    <section
      id={data.id}
      className={`bg-[var(--color-bg-main)] ${scrollMargin} ${sectionSpace}`}
    >
      <div
        className={`grid gap-10 lg:grid-cols-[1fr_54rem] lg:gap-[6rem] ${sidePadding}`}
      >
        <div className="flex min-w-0 flex-col">
          <SectionTitle data={data} breakAccent />

          <h3
            data-reveal
            className="mt-9 font-sans text-[0.8rem] font-bold uppercase tracking-[0.16em] text-[var(--color-text-muted)] lg:mt-[3rem] lg:text-[1.15rem]"
          >
            {data.info.title}
          </h3>
          <ul
            data-reveal
            className="mt-4 grid gap-3 sm:grid-cols-2 lg:mt-[1.6rem] lg:flex-1 lg:auto-rows-fr lg:gap-[1.2rem]"
          >
            {company.contactItems.map((item) => {
              const content = (
                <>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--color-green-soft)] text-[var(--color-green)] transition-colors duration-300 group-hover:bg-[var(--color-green)] group-hover:text-[var(--color-white)] lg:size-[3.2rem]">
                    <Icon
                      name={item.icon}
                      className="size-5 lg:size-[1.45rem]"
                      strokeWidth={1.8}
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-sans text-[0.8rem] font-medium text-[var(--color-text-muted)] lg:text-[1.15rem]">
                      {item.title}
                    </span>
                    <span
                      className={`mt-0.5 block whitespace-pre-line font-sans text-[0.95rem] font-bold text-[var(--color-ink)] transition-colors duration-300 lg:mt-[0.3rem] lg:text-[1.3rem] lg:leading-[1.95rem] ${item.url ? "group-hover:text-[var(--color-green)]" : ""}`}
                    >
                      {item.lines.join("\n")}
                    </span>
                  </span>
                  {item.url && (
                    <Icon
                      name="TbArrowUpRight"
                      className="absolute right-3 top-3 size-4 text-[var(--color-text-muted)] transition-colors group-hover:text-[var(--color-green)] lg:right-[1.2rem] lg:top-[1.2rem] lg:size-[1.4rem]"
                      strokeWidth={2}
                    />
                  )}
                </>
              );
              // the room on the right is kept for the corner arrow, so only the links have it
              const row = `group relative flex h-full items-center gap-4 rounded-[1.25rem] border border-[var(--color-border)] bg-[var(--color-white)] py-4 pl-4 transition-colors duration-300 hover:border-[var(--color-border-strong)] lg:gap-[1rem] lg:rounded-[1.5rem] lg:border-[0.0625rem] lg:py-[1.6rem] lg:pl-[1.6rem] ${item.url ? "pr-8 lg:pr-[2.4rem]" : "pr-4 lg:pr-[1.4rem]"}`;
              return (
                <li key={item.id}>
                  {item.url ? (
                    <a href={item.url} {...external(item.url)} className={row}>
                      {content}
                    </a>
                  ) : (
                    <p className={row}>{content}</p>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div
          data-reveal
          className="rounded-[1.5rem] border border-[var(--color-border)] bg-[var(--color-white)] p-6 shadow-[0_2.4rem_4.8rem_-3rem_var(--color-shadow-strong)] sm:p-9 lg:flex lg:flex-col lg:justify-center lg:rounded-[2rem] lg:border-[0.0625rem] lg:px-[4rem] lg:py-[3.6rem]"
        >
          <h3 className="font-display text-[1.5rem] font-semibold leading-tight tracking-[-0.01em] text-[var(--color-ink)] sm:text-[1.75rem] lg:text-[2.6rem]">
            {data.form.title}
          </h3>
          <p className="mt-2 font-sans text-[0.95rem] text-[var(--color-text-soft)] lg:mt-[0.7rem] lg:text-[1.35rem]">
            {data.form.text}
          </p>
          {form && (
            <EnquiryForm data={form} services={services} plants={plants} />
          )}
        </div>
      </div>
    </section>
  );
};
