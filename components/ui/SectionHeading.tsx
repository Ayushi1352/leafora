/*
  Sizes from 1024px up are set on a 1920px canvas: 1 canvas pixel = 0.0625rem
  (the root font is 100vw / 120 there, at most 16px, so 1920px, 1440px and 1024px screens show the same layout,
  only scaled).
*/

/**
 * Size of every section title on phones and tablets (it shrinks with the screen so each of its two lines, the title
 * and the highlighted words, fits on one line: the longest is about 10.4 times the font size wide); from 1024px up the
 * canvas size
 */
const titleSize =
  "text-[length:min(2.4rem,calc((100vw-2rem)/10.8))] leading-[1.12] sm:text-[length:min(3.1rem,calc((100vw-4rem)/10.8))] lg:text-[4.8rem] lg:leading-[5.5rem]";

/** Size of the text under a title */
const introSize = "text-base leading-[1.7] sm:text-[1.05rem] lg:text-[1.45rem] lg:leading-[2.35rem]";

type SectionLabelProps = {
  label: string;
  light: boolean;
};

/** Small spaced capitals after a small leaf: "🌿 OUR SERVICES", terracotta on light backgrounds and light green on forest */
const SectionLabel = ({ label, light }: SectionLabelProps) => (
  <p
    className={`inline-flex items-center gap-2 font-sans text-[0.75rem] font-bold uppercase leading-none tracking-[0.2em] sm:text-[0.8rem] lg:gap-[0.8rem] lg:text-[1.1rem] ${
      light ? "text-[var(--color-green-light)]" : "text-[var(--color-clay)]"
    }`}
  >
    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 shrink-0 lg:size-[1.4rem]">
      <path
        d="M2.5 13.5C2.5 7 6.5 2.5 13.5 2.5 13.5 9.5 9 13.5 2.5 13.5Z"
        fill="currentColor"
        fillOpacity=".18"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M2.5 13.5 9.5 6.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
    {label}
  </p>
);

type Props = {
  label: string;
  titleTop: string;
  titleAccent: string;
  description?: string;
  align?: "left" | "center";
  /** the highlighted words on a line of their own from 1024px up too (phones and tablets always break before them) */
  breakAccent?: boolean;
  /** "light" on the forest band, "dark" on cream and sand */
  tone?: "light" | "dark";
};

/** A section's label, its serif title (the highlighted words in green italics) and the intro text, on the left or centred */
export const SectionHeading = ({ label, titleTop, titleAccent, description, align = "left", breakAccent = false, tone = "dark" }: Props) => {
  const center = align === "center";
  const light = tone === "light";
  return (
    <div data-reveal className={center ? "mx-auto flex max-w-[44rem] flex-col items-center text-center lg:max-w-[84rem]" : ""}>
      <SectionLabel label={label} light={light} />
      <h2
        className={`mt-4 font-display font-medium tracking-[-0.02em] lg:mt-[1.6rem] ${titleSize} ${light ? "text-[var(--color-white)]" : "text-[var(--color-ink)]"}`}
      >
        {titleTop}{" "}
        <span className={`${breakAccent ? "block" : "block lg:inline"} italic ${light ? "text-[var(--color-green-light)]" : "text-[var(--color-green)]"}`}>
          {titleAccent}
        </span>
      </h2>
      {description && (
        <p
          className={`mt-4 font-sans lg:mt-[1.4rem] ${introSize} ${center ? "max-w-[40rem] lg:max-w-[62rem]" : "max-w-[40rem] lg:max-w-[56rem]"} ${
            light ? "text-[var(--color-white-70)]" : "text-[var(--color-text-soft)]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
};
