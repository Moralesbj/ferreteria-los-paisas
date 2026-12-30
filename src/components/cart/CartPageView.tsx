"use client";

import { useCart } from "@/hooks/useCart";
import { CartLines } from "./CartLines";
import { CartTotal } from "./CartTotal";
import { CheckoutForm } from "./CheckoutForm";
import { EmptyCart } from "./EmptyCart";

export function CartPageView() {
  const { lines, clearCart } = useCart();

  if (lines.length === 0) {
    return (
      <div className="rounded-2xl bg-white shadow-card">
        <EmptyCart />
      </div>
    );
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
      <section aria-label="Productos del carrito" className="overflow-hidden rounded-2xl bg-white px-4 py-2 shadow-card sm:px-6">
        <CartLines />
        <button type="button" onClick={clearCart} className="min-h-11 font-semibold underline underline-offset-4">
          Vaciar carrito
        </button>
      </section>
      <section aria-label="Finalizar pedido" className="space-y-6 rounded-2xl bg-white p-5 shadow-card sm:p-6 lg:sticky lg:top-24">
        <h2 className="font-rotulo text-3xl font-extrabold">Finalizar pedido</h2>
        <CartTotal />
        <CheckoutForm />
      </section>
    </div>
  );
}
