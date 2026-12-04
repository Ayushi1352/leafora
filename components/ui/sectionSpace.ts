/**
 * Space of a section above and below its content: 48px for every section (the hero's bottom too) and on every screen,
 * phones, tablets, 1024px and 1440px alike. From 1024px up it is set in px, not rem, so it does not scale with the canvas.
 */
export const sectionSpace = "py-12 lg:py-[48px]";

/** The fixed header's compact height, so a menu link scrolls its section to just below the header */
export const scrollMargin = "scroll-mt-16 lg:scroll-mt-[5.5rem]";

/** Side space of the content: phones and tablets, and from 1024px up the canvas' 7rem margins */
export const sidePadding = "px-4 sm:px-6 md:px-8 lg:px-[7rem]";
