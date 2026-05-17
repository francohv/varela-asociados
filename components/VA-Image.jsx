"use client";

import { useState } from "react";

/**
 * Imagen con fallback de marca.
 * Si la imagen no carga, en lugar de un hueco vacío muestra un
 * placeholder sobrio (mist + marca) que mantiene el nivel premium.
 */
export default function VAImage({
  src,
  alt,
  className = "",
  fallbackLabel = "Varela & Asociados",
  loading = "lazy",
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-va-mist ${className}`}
      >
        <div className="flex flex-col items-center gap-2 text-va-muted-ink">
          <span className="h-px w-8 bg-va-blue/50" />
          <span className="text-xs font-semibold uppercase tracking-eyebrow">
            {fallbackLabel}
          </span>
        </div>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
