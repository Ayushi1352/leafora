import type { IconType } from "react-icons";
import {
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaStar,
  FaYoutube,
} from "react-icons/fa6";
import {
  TbArrowRight,
  TbArrowUpRight,
  TbBrandWhatsapp,
  TbCheck,
  TbChevronDown,
  TbClock,
  TbDroplet,
  TbLayoutGrid,
  TbMail,
  TbMapPin,
  TbMenu2,
  TbMessage2,
  TbPhone,
  TbPlant,
  TbPlant2,
  TbPlus,
  TbQuote,
  TbRecycle,
  TbShieldCheck,
  TbShovel,
  TbSun,
  TbTruckDelivery,
  TbUser,
  TbUserCheck,
  TbX,
} from "react-icons/tb";

// Every icon the site can use, by the name templates.json stores. A new icon is added here once.
const icons: Record<string, IconType> = {
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaStar,
  FaYoutube,
  TbArrowRight,
  TbArrowUpRight,
  TbBrandWhatsapp,
  TbCheck,
  TbChevronDown,
  TbClock,
  TbDroplet,
  TbLayoutGrid,
  TbMail,
  TbMapPin,
  TbMenu2,
  TbMessage2,
  TbPhone,
  TbPlant,
  TbPlant2,
  TbPlus,
  TbQuote,
  TbRecycle,
  TbShieldCheck,
  TbShovel,
  TbSun,
  TbTruckDelivery,
  TbUser,
  TbUserCheck,
  TbX,
};

type Props = {
  name: string;
  className?: string;
  // Line thickness of the outline icons (Tb); the filled icons (Fa) keep their own shape.
  strokeWidth?: number;
};

export const Icon = ({ name, className, strokeWidth }: Props) => {
  const Component = icons[name] ?? TbCheck;
  return (
    <Component
      className={className}
      strokeWidth={name.startsWith("Tb") ? strokeWidth : undefined}
      aria-hidden="true"
    />
  );
};
