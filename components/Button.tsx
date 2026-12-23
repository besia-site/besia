import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "sombre";
type Size = "sm" | "md" | "lg";

/* Styles : app/besia.css (design system). */
const variantClasses: Record<Variant, string> = {
  primary: "bs-bouton-principal",
  secondary: "bs-bouton-second",
  ghost: "bs-bouton-discret",
  danger: "bs-bouton-danger",
  sombre: "bs-bouton-sombre",
};

const sizeClasses: Record<Size, string> = {
  sm: "bs-bouton-petit",
  md: "",
  lg: "bs-bouton-grand",
};

const baseClasses = "bs-bouton";

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

/**
 * Bouton partagé : rend un <Link> si `href` est fourni, un <button> sinon.
 * Toutes les pages utilisent ce composant — jamais de styles inline.
 */
export function Button({ variant = "primary", size = "md", className = "", children, ...rest }: ButtonProps) {
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchorRest } = rest as ButtonAsLink;
    return (
      <Link href={href} className={classes} {...anchorRest}>
        {children}
      </Link>
    );
  }

  const { type = "button", ...buttonRest } = rest as ButtonAsButton;
  return (
    <button type={type} className={classes} {...buttonRest}>
      {children}
    </button>
  );
}