"use client";

import { useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { ui } from "@/config/i18n";
import type { Localized, SectionId } from "@/config/site.types";
import { useLanguage } from "@/hooks/useLanguage";
import { instagramUrl } from "@/lib/social";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { MenuButton } from "@/components/ui/MenuButton";
import { InstagramButton } from "@/components/ui/InstagramButton";
import { InstagramIcon, MenuIcon } from "@/components/ui/icons";

const { business } = siteConfig;
const navSections: SectionId[] = siteConfig.sections.filter((id) => id !== "hero");

function navLabel(id: SectionId): Localized {
  return id === "offerings" ? siteConfig.offerings.title : ui.nav[id];
}

export function Navbar() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-primary/20 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 md:px-8">
        <a href="#hero" className="flex items-center gap-2.5">
          {business.logo && (
            <Image
              src={business.logo}
              alt={business.name}
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover ring-1 ring-primary/50"
            />
          )}
          <span className="font-heading text-lg font-bold tracking-[0.18em] text-primary">
            {business.logoText ?? business.name}
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navSections.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="text-sm font-semibold uppercase tracking-wide text-foreground/70 transition-colors hover:text-primary"
              >
                {t(navLabel(id))}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          {business.instagram && (
            <a
              href={instagramUrl(business.instagram)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t(ui.actions.instagramAria)}
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-secondary/40 text-secondary transition-colors hover:bg-secondary/10 md:flex"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
          )}
          {business.menuUrl && (
            <a
              href={business.menuUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t(ui.actions.menuAria)}
              className="hidden items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 md:inline-flex"
            >
              <MenuIcon className="h-4 w-4" />
              {t(ui.actions.menu)}
            </a>
          )}
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? t(ui.menu.close) : t(ui.menu.open)}
            aria-expanded={isOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full text-primary md:hidden"
          >
            <span className="text-xl">{isOpen ? "✕" : "☰"}</span>
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="flex flex-col gap-1 border-t border-primary/15 bg-background px-6 py-4 md:hidden">
          {navSections.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setIsOpen(false)}
              className="block py-2 text-base font-semibold uppercase tracking-wide text-foreground/80 transition-colors hover:text-primary"
            >
              {t(navLabel(id))}
            </a>
          ))}
          <div className="mt-3 flex flex-col gap-2.5">
            <MenuButton className="w-full" />
            <InstagramButton className="w-full" />
          </div>
        </div>
      )}
    </header>
  );
}
