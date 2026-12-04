import rawData from "@/data/templates.json";
import type { LeaforaTemplateData } from "@/types/templates.types";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { PlantsSection } from "@/components/sections/PlantsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhySection } from "@/components/sections/WhySection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

const templateData: LeaforaTemplateData = rawData;
const sectionData = templateData.categories.Startup.sections;
const commonData = templateData.common;

/*
  One landing page. Each section's id (templates.json) matches the menu and footer links ("#about" → id="about").
  The reviews name the service they booked from the services, the enquiry form lists the services and the plants,
  and a plant's "Enquire" button picks that plant in the form (#contact).
*/
export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection data={sectionData.Hero?.variants?.StartupHero1} />
      <AboutSection data={sectionData.About?.variants?.StartupAbout1} />
      <WhySection data={sectionData.Why?.variants?.StartupWhy1} />
      <ServicesSection
        data={sectionData.Services?.variants?.StartupServices1}
      />
      <PlantsSection data={sectionData.Plants?.variants?.StartupPlants1} />
      <TestimonialsSection
        data={sectionData.Testimonials?.variants?.StartupTestimonials1}
        services={sectionData.Services?.variants?.StartupServices1?.items}
      />
      <FaqSection data={sectionData.Faq?.variants?.StartupFaq1} />
      <ContactSection
        data={sectionData.Contact?.variants?.StartupContact1}
        form={sectionData.EnquiryForm?.variants?.StartupEnquiryForm1}
        services={sectionData.Services?.variants?.StartupServices1?.items}
        plants={sectionData.Plants?.variants?.StartupPlants1?.items}
        company={commonData.company}
      />
    </main>
  );
}
