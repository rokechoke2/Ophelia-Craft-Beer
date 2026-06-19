"use client";

import { siteConfig } from "@/config/site.config";
import { ui } from "@/config/i18n";
import { useLanguage } from "@/hooks/useLanguage";
import { instagramUrl } from "@/lib/social";
import { InstagramIcon } from "@/components/ui/icons";

const { business } = siteConfig;

export function FloatingInstagram() {
  const { t } = useLanguage();

  if (!business.instagram) return null;

  return (
    <a
      href={instagramUrl(business.instagram)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t(ui.actions.instagramAria)}
      className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105"
    >
      <InstagramIcon className="h-7 w-7" />
    </a>
  );
}
