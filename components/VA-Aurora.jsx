/**
 * Aurora background (variante oscura, sutil) para el hero de Varela.
 * Adaptación en JS + CSS puro del patrón "Aurora" de Aceternity,
 * sin dependencias externas. El estilo vive en globals.css (.va-aurora*).
 * Respeta prefers-reduced-motion.
 */
export default function VAAurora() {
  return (
    <div className="va-aurora-wrap" aria-hidden="true">
      <div className="va-aurora" />
    </div>
  );
}
