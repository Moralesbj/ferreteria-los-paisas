"use client";

import Image, { type ImageProps } from "next/image";
import { ImageOff } from "lucide-react";
import { useState } from "react";

/** Imagen que ocupa su contenedor y muestra un reemplazo si no carga. */
export function SafeImage({ alt, className = "", ...props }: Omit<ImageProps, "fill">) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="absolute inset-0 grid place-content-center justify-items-center gap-2 bg-mist p-3 text-center text-navy/70">
        <ImageOff aria-hidden="true" className="size-8" />
        <span className="text-xs">{alt || "Foto no disponible"}</span>
      </span>
    );
  }

  return <Image fill alt={alt} className={`object-cover ${className}`} onError={() => setFailed(true)} {...props} />;
}
