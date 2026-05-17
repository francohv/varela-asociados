import { ArrowRight } from "lucide-react";

/**
 * Botón / link de Varela & Asociados.
 * Variantes: primary | outline | ghost | white
 */
export default function VAButton({
  as = "a",
  href = "#",
  variant = "primary",
  size = "md",
  withArrow = false,
  className = "",
  children,
  ...props
}) {
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-va-blue-bright focus-visible:ring-offset-2";

  const sizes = {
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const variants = {
    primary:
      "bg-va-blue text-white hover:bg-va-blue-bright shadow-va-soft hover:-translate-y-0.5",
    outline:
      "border border-va-graphite/40 text-va-ink hover:border-va-blue hover:text-va-blue",
    ghost: "text-va-ink hover:text-va-blue",
    white:
      "bg-white text-va-ink hover:bg-va-mist shadow-va-soft hover:-translate-y-0.5",
    "outline-light":
      "border border-white/25 text-white hover:bg-white/10 hover:border-white/40",
  };

  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  const Tag = as;

  return (
    <Tag href={as === "a" ? href : undefined} className={cls} {...props}>
      {children}
      {withArrow && (
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </Tag>
  );
}
