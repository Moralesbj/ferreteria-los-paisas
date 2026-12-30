import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "sun" | "navy" | "outline" | "outline-light";
type Size = "sm" | "md" | "lg";

const base =
  "font-rotulo relative inline-flex items-center justify-center gap-2 rounded-lg text-center font-bold uppercase tracking-wide transition duration-200 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-55 disabled:active:scale-100";

const variants: Record<Variant, string> = {
  sun: "bg-sun text-navy hover:bg-white hover:shadow-lift enabled:hover:-translate-y-0.5",
  navy: "bg-navy text-white hover:bg-sun hover:text-navy disabled:hover:bg-navy disabled:hover:text-white",
  outline: "border-2 border-navy/20 text-navy hover:border-navy hover:bg-navy hover:text-white",
  "outline-light": "border-2 border-white/50 text-white hover:border-white hover:bg-white hover:text-navy",
};

const sizes: Record<Size, string> = {
  sm: "min-h-11 px-3 text-sm sm:px-4",
  md: "min-h-12 px-5 text-base",
  lg: "min-h-14 px-7 text-lg",
};

export function buttonStyles(variant: Variant = "navy", size: Size = "md", className = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`;
}

interface StyleProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: StyleProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={buttonStyles(variant, size, className)} {...props} />;
}

interface ButtonLinkProps extends StyleProps {
  href: string;
  onClick?: () => void;
  "aria-label"?: string;
}

/** Enlace con apariencia de botón. Las direcciones externas abren otra pestaña. */
export function ButtonLink({ variant, size, className, href, ...props }: ButtonLinkProps) {
  const styles = buttonStyles(variant, size, className);
  return href.startsWith("http") ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={styles} {...props} />
  ) : (
    <Link href={href} className={styles} {...props} />
  );
}
