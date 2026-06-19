"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { useLanguage } from "@/hooks/useLanguage";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const { about } = siteConfig;

export function AboutSplit() {
  const { t } = useLanguage();

  return (
    <Section id="about" className="border-t border-white/[0.06] bg-background">
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <Reveal className="order-last md:order-first">
          <div className="mx-auto w-full max-w-lg">
            {about.image && (
              <div className="relative aspect-[1195/896] w-full overflow-hidden rounded-2xl border border-white/10">
                <Image
                  src={about.image}
                  alt={t(about.title)}
                  fill
                  sizes="(max-width: 768px) 88vw, 480px"
                  className="object-cover"
                />
              </div>
            )}
          </div>
        </Reveal>

        <Reveal>
          <SectionHeading eyebrow={about.eyebrow} title={about.title} />
          <div className="mt-6 space-y-4">
            {t(about.body).map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-foreground/65"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {about.highlights && about.highlights.length > 0 && (
            <dl className="mt-9 grid grid-cols-3 gap-8 border-t border-white/[0.08] pt-7">
              {about.highlights.map((highlight) => (
                <div key={highlight.value}>
                  <dt className="font-heading text-xl font-medium text-primary md:text-2xl">
                    {highlight.value}
                  </dt>
                  <dd className="mt-1 text-xs uppercase tracking-wide text-foreground/45">
                    {t(highlight.label)}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </Reveal>
      </div>
    </Section>
  );
}
