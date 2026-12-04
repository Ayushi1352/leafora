/** Shared shape of the buttons (fully rounded pills): height, padding and text size on phones, tablets and from 1024px up */
export const buttonSize =
  "h-12 gap-2 rounded-full px-6 text-[0.95rem] lg:h-[4.3rem] lg:gap-[0.8rem] lg:px-[2.4rem] lg:text-[1.35rem]";

/**
 * Leaf green button with white text ("Shop Plants", the header's "Book a Visit", the form button): on hover it turns
 * white with green text, and its green border keeps its shape on white cards
 */
export const buttonClass =
  "group inline-flex items-center justify-center whitespace-nowrap border-2 border-[var(--color-green)] bg-[var(--color-green)] font-sans font-bold text-[var(--color-white)] shadow-[0_0.9rem_1.8rem_-1rem_var(--color-shadow-green)] transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-white)] hover:text-[var(--color-green)] disabled:hover:translate-y-0 disabled:hover:bg-[var(--color-green)] disabled:hover:text-[var(--color-white)] lg:border-[0.125rem] disabled:cursor-wait disabled:opacity-80";

/** Outlined button on light backgrounds ("Book a Free Visit" in the hero): forest outline, filled leaf green on hover */
export const outlineButtonClass =
  "inline-flex items-center justify-center whitespace-nowrap border border-[var(--color-ink)] font-sans font-bold text-[var(--color-ink)] transition-colors duration-300 hover:border-[var(--color-green)] hover:bg-[var(--color-green)] hover:text-[var(--color-white)] lg:border-[0.125rem]";

/** arrow inside a button that moves a little to the right on hover */
export const buttonArrow =
  "shrink-0 transition-transform duration-300 group-hover:translate-x-1";
