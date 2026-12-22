import type { HTMLAttributes, ReactNode } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  /** Ajoute un effet de survol (lift + bordure accent). */
  interactive?: boolean;
};

/** Carte partagée : surface, bordure, rayon et ombre du design system. */
export function Card({ children, interactive = false, className = "", ...rest }: CardProps) {
  return (
    <div
      className={
        `rounded-card bg-surface border border-border shadow-card p-5 ` +
        (interactive
          ? "transition-all duration-200 hover:-translate-y-1 hover:border-accent/60 hover:shadow-raised "
          : "") +
        className
      }
      {...rest}
    >
      {children}
    </div>
  );
}