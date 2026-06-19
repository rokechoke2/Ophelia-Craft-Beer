"use client";

import type { Localized } from "@/config/site.types";
import { useLanguage } from "@/hooks/useLanguage";

type HeadingTone = "default" | "onColor";

interface SectionHeadingProps {
  title: Localized;
  subtitle?: Localized;
  eyebrow?: Localized;
  tone?: HeadingTone;
  align?: "left" | "center";
}

const toneClasses: Record<HeadingTone, { title: string; subtitle: string; eyebrow: string; rule: string }> = {
  default: {
    title: "text-foreground",
    subtitle: "text-foreground/60",
    eyebrow: "text-primary",
    rule: "bg-primary/60",
  },
  onColor: {
    title: "text-primary-foreground",
    subtitle: "text-primary-foreground/70",
    eyebrow: "text-primary-foreground/80",
    rule: "bg-primary-foreground/50",
  },
};

export function SectionHeading({
  title,
  subtitle,
  eyebrow,
  tone = "default",
  align = "left",
}: SectionHeadingProps) {
  const { t } = useLanguage();
  const styles = toneClasses[tone];

  return (
    <div className={align === "center" ? "flex flex-col items-center text-center" : ""}>
      {eyebrow && (
        <span
          className={`mb-4 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] ${styles.eyebrow}`}
        >
          <span className={`h-px w-7 ${styles.rule}`} />
          {t(eyebrow)}
        </span>
      )}
      <h2
        className={`font-heading text-2xl font-medium uppercase leading-tight tracking-[0.02em] md:text-[2rem] ${styles.title}`}
      >
        {t(title)}
      </h2>
      {subtitle && (
        <p className={`mt-4 max-w-xl text-base leading-relaxed ${styles.subtitle}`}>
          {t(subtitle)}
        </p>
      )}
    </div>
  );
}
