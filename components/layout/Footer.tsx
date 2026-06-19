"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { ui } from "@/config/i18n";
import type { Localized, SectionId } from "@/config/site.types";
import { useLanguage } from "@/hooks/useLanguage";
import { instagramUrl } from "@/lib/social";
import { InstagramIcon, MenuIcon } from "@/components/ui/icons";

const { business, offerings, sections } = siteConfig;
const navSections: SectionId[] = sections.filter((id) => id !== "hero");

function navLabel(id: SectionId): Localized {
  return id === "offerings" ? offerings.title : ui.nav[id];
}

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-white/10 bg-surface text-foreground">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-12 md:grid md:grid-cols-[1.6fr_1fr_1.2fr] md:gap-10 md:px-8 md:py-14">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            {business.logo && (
              <Image
                src={business.logo}
                alt={business.name}
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover ring-1 ring-primary/50"
              />
            )}
            <span className="font-heading text-xl font-bold tracking-[0.18em] text-primary">
              {business.logoText ?? business.name}
            </span>
          </div>
          <p className="max-w-xs text-sm text-foreground/60">
            {t(siteConfig.seo.description)}
          </p>
          {business.hours && (
            <p className="text-sm font-semibold text-primary/90">
              {t(business.hours)}
            </p>
          )}
        </div>

        <nav className="flex flex-col gap-3">
          <span className="text-xs font-bold uppercase tracking-wide text-foreground/40">
            {t(ui.footer.sections)}
          </span>
          {navSections.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="text-sm text-foreground/70 transition-colors hover:text-primary"
            >
              {t(navLabel(id))}
            </a>
          ))}
          {business.menuUrl && (
            <a
              href={business.menuUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-foreground/70 transition-colors hover:text-primary"
            >
              <MenuIcon className="h-4 w-4" />
              {t(ui.actions.menu)}
            </a>
          )}
        </nav>

        <div className="flex flex-col gap-4">
          <span className="text-xs font-bold uppercase tracking-wide text-foreground/40">
            {t(ui.footer.follow)}
          </span>
          {business.instagram && (
            <a
              href={instagramUrl(business.instagram)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t(ui.actions.instagramAria)}
              className="inline-flex w-fit items-center gap-2.5 rounded-full border border-secondary/40 px-4 py-2 text-sm font-semibold text-secondary transition-colors hover:bg-secondary/10"
            >
              <InstagramIcon className="h-5 w-5" />
              @{business.instagram.replace(/^@/, "")}
            </a>
          )}
          <a
            href="https://www.estudiove.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex w-fit items-center gap-2.5 opacity-80 transition-opacity hover:opacity-100"
          >
            <Image
              src="/estudio-ve-logo.png"
              alt="Estudio Ve"
              width={400}
              height={283}
              className="h-7 w-auto"
            />
            <span className="text-sm text-foreground/60">
              {t(ui.footer.designedBy)}{" "}
              <span className="font-semibold text-foreground/80">Estudio Ve</span>
            </span>
          </a>
        </div>
      </div>

      <div className="border-t border-primary/10">
        <div className="mx-auto w-full max-w-6xl px-6 py-5 text-center md:px-8 md:text-left">
          <p className="text-xs text-foreground/50">
            © {new Date().getFullYear()} {business.name}. {t(ui.footer.rights)}
          </p>
        </div>
      </div>
    </footer>
  );
}
