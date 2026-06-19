"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { useLanguage } from "@/hooks/useLanguage";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { MenuButton } from "@/components/ui/MenuButton";

const { promo } = siteConfig;

export function Promo() {
  const { t } = useLanguage();

  return (
    <Section id="promo" className="border-t border-white/[0.06] bg-surface">
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <Reveal className="mx-auto w-full max-w-md">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-white/10">
            <Image
              src={promo.image}
              alt={t(promo.title)}
              fill
              sizes="(max-width: 768px) 88vw, 440px"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <SectionHeading
            eyebrow={promo.eyebrow}
            title={promo.title}
            subtitle={promo.subtitle}
          />
          <p className="mt-6 text-sm leading-relaxed text-foreground/50">
            {t(promo.caption)}
          </p>
          <div className="mt-6">
            <MenuButton />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
