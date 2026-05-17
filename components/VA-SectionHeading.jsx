import Reveal from "@/components/shared/Reveal";

/**
 * Encabezado de sección de Varela & Asociados.
 * Tono editorial: eyebrow tracked + título grande + subtítulo.
 */
export default function VASectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  light = false,
  className = "",
}) {
  const isCenter = align === "center";

  return (
    <div
      className={`${isCenter ? "mx-auto text-center" : "text-left"} max-w-2xl ${className}`}
    >
      {eyebrow && (
        <Reveal>
          <div
            className={`mb-5 flex items-center gap-3 ${
              isCenter ? "justify-center" : ""
            }`}
          >
            <span
              className={`h-px w-8 ${light ? "bg-va-blue-bright" : "bg-va-blue"}`}
            />
            <span
              className={`text-xs font-semibold uppercase tracking-eyebrow ${
                light ? "text-va-blue-bright" : "text-va-blue"
              }`}
            >
              {eyebrow}
            </span>
          </div>
        </Reveal>
      )}

      <Reveal delay={80}>
        <h2
          className={`text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.7rem] ${
            light ? "text-white" : "text-va-ink"
          }`}
        >
          {title}
        </h2>
      </Reveal>

      {subtitle && (
        <Reveal delay={160}>
          <p
            className={`mt-5 text-base leading-relaxed sm:text-lg ${
              light ? "text-va-muted" : "text-va-muted-ink"
            }`}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
