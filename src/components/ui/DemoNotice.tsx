import { Info } from "lucide-react";
import { store } from "@/config/store";

export function DemoNotice({ tone = "dark" }: { tone?: "dark" | "light" }) {
  if (!store.demoMode) return null;
  return (
    <p
      className={`flex items-start gap-2.5 rounded-lg px-4 py-3 text-sm ${
        tone === "light" ? "bg-white/10 text-white" : "bg-sun/20 text-navy"
      }`}
    >
      <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <span>
        <strong>Catálogo de demostración.</strong> Los precios, las etiquetas y la disponibilidad son
        ejemplos. Confírmalos con la ferretería antes de comprar.
      </span>
    </p>
  );
}
