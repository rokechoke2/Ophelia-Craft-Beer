"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { useLanguage } from "@/hooks/useLanguage";
import { Reveal } from "@/components/ui/Reveal";
import { MenuButton } from "@/components/ui/MenuButton";
import { InstagramButton } from "@/components/ui/InstagramButton";

const { hero } = siteConfig;

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative scroll-mt-16 overflow-hidden bg-background"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-[1.05fr_0.95fr] md:px-8 md:py-28">
        <Reveal>
          {hero.eyebrow && (
            <span className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              <span className="h-px w-7 bg-primary/60" />
              {t(hero.eyebrow)}
            </span>
          )}
          <h1 className="mt-5 font-heading text-[2.6rem] font-medium uppercase leading-[1.08] tracking-[0.01em] text-primary md:text-6xl">
            {t(hero.title)}
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-foreground/65 md:text-lg">
            {t(hero.subtitle)}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <MenuButton label={hero.ctaText} />
            <InstagramButton variant="outline" />
          </div>
        </Reveal>

        {hero.backgroundImage && (
          <Reveal delay={0.1} className="mx-auto w-full max-w-lg">
            <div className="relative aspect-[1092/960] w-full overflow-hidden rounded-2xl border border-white/10 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.8)]">
              <Image
                src={hero.backgroundImage}
                alt={`${siteConfig.business.name} — bar de fábrica`}
                fill
                priority
                sizes="(max-width: 768px) 88vw, 480px"
                className="object-cover"
              />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
