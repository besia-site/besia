import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  hint?: string;
};

/** Champ de saisie partagé, cohérent avec le design system. */
export function Input({ label, hint, id, className = "", ...rest }: InputProps) {
  const inputId = id ?? rest.name;
  return (
    <div className="flex flex-col gap-1.5">
      {label ? (
        <label htmlFor={inputId} className="text-sm font-medium text-foreground">
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        className={
          "h-11 w-full rounded-button bg-surface border border-border px-3.5 text-sm " +
          "text-foreground placeholder:text-muted focus:outline-2 focus:outline-accent " +
          "transition-colors " +
          className
        }
        {...rest}
      />
      {hint ? <p className="text-xs text-muted">{hint}</p> : null}
    </div>
  );
}