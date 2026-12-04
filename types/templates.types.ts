export interface ThemeFonts {
  primary: string;
  display: string;
}

export interface ThemeData {
  fonts: ThemeFonts;
}

export interface SiteMetadataData {
  title: string;
  description: string;
  lang: string;
}

export interface LinkItem {
  id: string;
  label: string;
  url: string;
}

export interface ContactItem {
  id: string;
  icon: string;
  title: string;
  lines: string[];
  url?: string;
}

export interface SocialLink {
  id: string;
  icon: string;
  label: string;
  url: string;
}

export interface CompanyData {
  logo: string;
  logoLight: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  contactItems: ContactItem[];
}

export interface FooterLinkGroup {
  id: string;
  title: string;
  linkIds: string[];
}

export interface FooterData {
  description: string;
  socialLabel: string;
  socialLinks: SocialLink[];
  linkGroups: FooterLinkGroup[];
  contactTitle: string;
  contactIds: string[];
  copyrightText: string;
  poweredBy: {
    label: string;
    url: string;
  };
}

export interface HeaderData {
  logoUrl: string;
  homeLabel: string;
  navLinks: LinkItem[];
  buttonText: string;
  buttonUrl: string;
  mainNavLabel: string;
  mobileNavLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
}

export interface HeroData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  primaryButton: {
    text: string;
    url: string;
  };
  secondaryButton: {
    text: string;
    url: string;
  };
  card: {
    label: string;
    title: string;
    price: string;
    image: string;
    imageAlt: string;
  };
  badge: {
    icon: string;
    label: string;
  };
  image: string;
  imageAlt: string;
}

export interface FeatureItem {
  id: string;
  icon: string;
  title: string;
  text: string;
}

export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  text: string;
  price: string;
  image: string;
  imageAlt: string;
}

export interface ServicesData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  items: ServiceItem[];
}

export interface PlantCategory {
  id: string;
  title: string;
}

export interface PlantItem {
  id: string;
  category: string;
  tag?: string;
  title: string;
  size: string;
  light: string;
  water: string;
  price: string;
  oldPrice?: string;
  image: string;
  imageAlt: string;
}

export interface PlantsData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  lightLabel: string;
  waterLabel: string;
  detailsText: string;
  detailsUrl: string;
  categories: PlantCategory[];
  items: PlantItem[];
}

export interface AboutData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  features: FeatureItem[];
  badge: {
    value: string;
    label: string;
  };
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
}

export interface WhyData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  items: FeatureItem[];
  badge: {
    value: string;
    label: string;
  };
  image: string;
  imageAlt: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  serviceId: string;
  stars: number;
  image: string;
  imageAlt: string;
}

export interface TestimonialsData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  ratingLabel: string;
  serviceLabel: string;
  items: TestimonialItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  items: FaqItem[];
}

export interface FormField {
  placeholder: string;
  icon: string;
}

export interface EnquiryFormData {
  fields: {
    name: FormField;
    phone: FormField;
    email: FormField;
    city: FormField;
    service: FormField;
    plant: FormField;
    message: FormField;
  };
  button: string;
  sending: string;
  note: string;
  successTitle: string;
  success: string;
  closeLabel: string;
}

export interface ContactData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  info: {
    title: string;
  };
  form: {
    title: string;
    text: string;
  };
}

interface Variants<T> {
  variants: Record<string, T>;
}

export interface TemplateComponent {
  key: string;
  component: string;
}

export interface LeaforaTemplateData {
  common: {
    theme: ThemeData;
    metadata: SiteMetadataData;
    company: CompanyData;
    Footer: FooterData;
  };
  categories: {
    Startup: {
      sections: {
        Header?: Variants<HeaderData>;
        Hero?: Variants<HeroData>;
        Services?: Variants<ServicesData>;
        Plants?: Variants<PlantsData>;
        About?: Variants<AboutData>;
        Why?: Variants<WhyData>;
        Testimonials?: Variants<TestimonialsData>;
        Faq?: Variants<FaqData>;
        Contact?: Variants<ContactData>;
        EnquiryForm?: Variants<EnquiryFormData>;
      };
      templateComponents: {
        [template: string]: {
          shared: Record<string, string>;
          pages: Record<string, { components: TemplateComponent[] }>;
        };
      };
    };
  };
}
