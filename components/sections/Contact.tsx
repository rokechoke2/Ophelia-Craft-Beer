"use client";

import { siteConfig } from "@/config/site.config";
import { ui } from "@/config/i18n";
import { useLanguage } from "@/hooks/useLanguage";
import { instagramUrl } from "@/lib/social";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ClockIcon, InstagramIcon, MenuIcon } from "@/components/ui/icons";

const { business, contact } = siteConfig;

export function Contact() {
  const { t } = useLanguage();

  return (
    <Section id="contact" className="bg-primary text-primary-foreground">
      <div className="grid gap-12 md:grid-cols-2 md:items-center md:gap-16">
        <Reveal>
          <span className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-primary-foreground/70">
            <span className="h-px w-7 bg-primary-foreground/50" />
            {t(ui.contact.detailsTitle)}
          </span>
          <h2 className="mt-4 font-heading text-3xl font-medium uppercase leading-tight tracking-[0.02em] md:text-[2.4rem]">
            {t(contact.title)}
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-primary-foreground/75">
            {t(contact.subtitle)}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-col gap-6 border-t border-primary-foreground/15 pt-7 md:border-l md:border-t-0 md:pl-12 md:pt-0">
            {business.hours && (
              <div className="flex items-center gap-3">
                <ClockIcon className="h-5 w-5 shrink-0" />
                <div className="flex flex-col">
                  <span className="text-xs font-semibold uppercase tracking-wide text-primary-foreground/60">
                    {t(ui.contact.hours)}
                  </span>
                  <span className="text-base font-semibold">{t(business.hours)}</span>
                </div>
              </div>
            )}

            {business.instagram && (
              <div className="flex items-center gap-3">
                <InstagramIcon className="h-5 w-5 shrink-0" />
                <div className="flex flex-col">
                  <span className="text-xs font-semibold uppercase tracking-wide text-primary-foreground/60">
                    Instagram
                  </span>
                  <span className="text-base font-semibold">
                    @{business.instagram.replace(/^@/, "")}
                  </span>
                </div>
              </div>
            )}

            <div className="mt-1 flex flex-col gap-3 sm:flex-row">
              {business.menuUrl && (
                <a
                  href={business.menuUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t(ui.actions.menuAria)}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-background px-7 text-sm font-semibold text-foreground transition-opacity hover:opacity-90"
                >
                  <MenuIcon className="h-5 w-5" />
                  {t(ui.actions.menuFull)}
                </a>
              )}
              {business.instagram && (
                <a
                  href={instagramUrl(business.instagram)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t(ui.actions.instagramAria)}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-primary-foreground/30 px-7 text-sm font-semibold transition-colors hover:bg-primary-foreground/10"
                >
                  <InstagramIcon className="h-5 w-5" />
                  {t(ui.actions.instagram)}
                </a>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
