import Image from "next/image";
import type { CompanyData } from "@/types/templates.types";

type LogoProps = {
  company: CompanyData;
  /** "light" on the forest footer, "dark" on cream and sand */
  tone?: "light" | "dark";
  className: string;
};

/**
 * The Leafora logo image (templates.json → company.logo, and company.logoLight with cream letters for dark backgrounds):
 * a leaf green rounded square with a two-leaf sprout in a terracotta pot, beside "leafora" and the small spaced words
 * PLANTS & GARDENS, on transparent. It is sized in em, so its size follows the font size set by `className`.
 */
export const Logo = ({ company, tone = "dark", className }: LogoProps) => (
  <Image
    src={tone === "light" ? company.logoLight : company.logo}
    alt={company.logoAlt}
    width={company.logoWidth}
    height={company.logoHeight}
    quality={90}
    className={`block h-[2.5em] w-auto ${className}`}
  />
);
