import type { ProductTag } from "@/types/product";

const labels: Record<ProductTag, string> = {
  destacado: "Destacado",
  oferta: "Oferta",
  nuevo: "Nuevo",
  "mas-vendido": "Más vendido",
};

export function Badge({ tag }: { tag: ProductTag }) {
  const style = tag === "oferta" || tag === "nuevo" ? "bg-sun text-navy" : "bg-navy text-white";
  return (
    <span className={`font-rotulo inline-block rounded-md px-2.5 py-1 text-xs font-bold uppercase tracking-wide ${style}`}>
      {labels[tag]}
    </span>
  );
}
