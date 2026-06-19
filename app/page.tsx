import type { ComponentType } from "react";
import { siteConfig } from "@/config/site.config";
import type { SectionId } from "@/config/site.types";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingInstagram } from "@/components/ui/FloatingInstagram";
import { Hero } from "@/components/sections/Hero";
import { Offerings } from "@/components/sections/Offerings";
import { Promo } from "@/components/sections/Promo";
import { AboutSplit } from "@/components/sections/AboutSplit";
import { Contact } from "@/components/sections/Contact";

const sectionComponents: Record<SectionId, ComponentType> = {
  hero: Hero,
  offerings: Offerings,
  promo: Promo,
  about: AboutSplit,
  contact: Contact,
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {siteConfig.sections.map((id) => {
          const SectionComponent = sectionComponents[id];
          return <SectionComponent key={id} />;
        })}
      </main>
      <Footer />
      <FloatingInstagram />
    </>
  );
}
