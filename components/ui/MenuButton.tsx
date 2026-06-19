"use client";

import { siteConfig } from "@/config/site.config";
import { ui } from "@/config/i18n";
import type { Localized } from "@/config/site.types";
import { useLanguage } from "@/hooks/useLanguage";
import { Button } from "@/components/ui/Button";
import { MenuIcon } from "@/components/ui/icons";

interface MenuButtonProps {
  label?: Localized;
  variant?: "primary" | "outline" | "neon";
  className?: string;
}

export function MenuButton({
  label = ui.actions.menuFull,
  variant = "primary",
  className,
}: MenuButtonProps) {
  const { t } = useLanguage();
  const { menuUrl } = siteConfig.business;

  if (!menuUrl) return null;

  return (
    <Button
      href={menuUrl}
      external
      variant={variant}
      ariaLabel={t(ui.actions.menuAria)}
      className={className}
    >
      <MenuIcon className="mr-2 h-5 w-5" />
      {t(label)}
    </Button>
  );
}
