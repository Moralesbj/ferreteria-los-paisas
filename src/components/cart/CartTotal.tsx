"use client";

import { store } from "@/config/store";
import { useCart } from "@/hooks/useCart";
import { formatCurrency } from "@/lib/formatCurrency";

export function CartTotal() {
  const { itemCount, total } = useCart();
  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <p>
          <span className="block font-bold">Total estimado</span>
          <span className="text-sm text-navy/70">{itemCount === 1 ? "1 artículo" : `${itemCount} artículos`}</span>
        </p>
        <p data-testid="cart-total" className="font-rotulo text-4xl leading-none font-black tracking-tight">{formatCurrency(total)}</p>
      </div>
      <p className="mt-2 text-sm text-navy/75">
        {store.demoMode ? "Precios de ejemplo. " : ""}La ferretería confirma disponibilidad, valor final y entrega.
      </p>
    </div>
  );
}
