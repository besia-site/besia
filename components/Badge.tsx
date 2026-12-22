import type { ReactNode } from "react";

type BadgeVariant = "default" | "accent" | "success" | "warning" | "danger" | "demo";

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-surface-raised text-muted border-border",
  accent: "bg-accent/15 text-accent-hover border-accent/40",
  success: "bg-success/15 text-success border-success/40",
  warning: "bg-warning/15 text-warning border-warning/40",
  danger: "bg-danger/15 text-danger border-danger/40",
  demo: "bg-accent-2/15 text-accent-2 border-accent-2/40",
};

type BadgeProps = {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
};

/** Badge/puce partagé (catégories, statuts, « Démo live »…). */
export function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  return (
    <span
      className={
        `inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ` +
        variantClasses[variant] +
        ` ${className}`
      }
    >
      {children}
    </span>
  );
}