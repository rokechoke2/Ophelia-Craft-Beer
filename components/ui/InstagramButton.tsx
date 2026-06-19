"use client";

import { siteConfig } from "@/config/site.config";
import { ui } from "@/config/i18n";
import type { Localized } from "@/config/site.types";
import { useLanguage } from "@/hooks/useLanguage";
import { instagramUrl } from "@/lib/social";
import { Button } from "@/components/ui/Button";
import { InstagramIcon } from "@/components/ui/icons";

interface InstagramButtonProps {
  label?: Localized;
  variant?: "primary" | "outline" | "neon";
  className?: string;
}

export function InstagramButton({
  label = ui.actions.instagram,
  variant = "neon",
  className,
}: InstagramButtonProps) {
  const { t } = useLanguage();
  const { instagram } = siteConfig.business;

  if (!instagram) return null;

  return (
    <Button
      href={instagramUrl(instagram)}
      external
      variant={variant}
      ariaLabel={t(ui.actions.instagramAria)}
      className={className}
    >
      <InstagramIcon className="mr-2 h-5 w-5" />
      {t(label)}
    </Button>
  );
}
