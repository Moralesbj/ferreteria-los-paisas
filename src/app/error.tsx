"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-page py-28 lg:py-36">
      <h1 className="font-rotulo text-5xl leading-none font-black tracking-tight">No pudimos cargar esta página</h1>
      <p className="mt-4 max-w-lg text-lg text-navy/80">Tu carrito sigue guardado. Vuelve a intentarlo o regresa al inicio.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button onClick={retry}>Intentar de nuevo</Button>
        <ButtonLink href="/" variant="outline">Ir al inicio</ButtonLink>
      </div>
    </div>
  );
}
