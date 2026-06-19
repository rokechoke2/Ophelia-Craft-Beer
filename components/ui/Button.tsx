import type { ReactNode } from "react";

type ButtonVariant = "primary" | "outline" | "neon";

interface ButtonProps {
  href: string;
  variant?: ButtonVariant;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",
  outline:
    "border border-foreground/25 text-foreground hover:border-primary hover:text-primary",
  neon: "border border-secondary/45 text-secondary hover:bg-secondary/10",
};

export function Button({
  href,
  variant = "primary",
  external = false,
  className = "",
  ariaLabel,
  children,
}: ButtonProps) {
  const externalProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <a
      href={href}
      aria-label={ariaLabel}
      {...externalProps}
      className={`inline-flex h-12 items-center justify-center rounded-full px-7 text-sm font-semibold transition-colors duration-200 ${variantClasses[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
