"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Trash2 } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { formatCurrency } from "@/lib/formatCurrency";
import type { CartLine } from "@/types/cart";
import { QuantityStepper } from "@/components/products/QuantityStepper";
import { SafeImage } from "@/components/ui/SafeImage";

export function CartItem({ line, onNavigate }: { line: CartLine; onNavigate?: () => void }) {
  const { setQuantity, removeItem } = useCart();
  const { product, quantity, subtotal } = line;

  return (
    <motion.li
      layout="position"
      exit={{ opacity: 0, x: 48 }}
      transition={{ duration: 0.22 }}
      className="flex gap-4 border-b border-navy/10 py-4 last:border-0"
    >
      <span className="relative size-22 shrink-0 overflow-hidden rounded-xl bg-mist">
        <SafeImage src={product.image} alt="" sizes="88px" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <Link href={`/productos/${product.slug}`} onClick={onNavigate} className="leading-tight font-bold hover:underline">
              {product.name}
            </Link>
            <p className="text-sm text-navy/70">{formatCurrency(product.price)} c/u</p>
          </div>
          <button
            type="button"
            onClick={() => removeItem(product.id)}
            aria-label={`Eliminar ${product.name}`}
            className="-mt-2 -mr-2 grid size-11 shrink-0 place-items-center rounded-lg text-navy/70 transition-colors hover:bg-mist hover:text-navy"
          >
            <Trash2 aria-hidden="true" className="size-5" />
          </button>
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <QuantityStepper value={quantity} onChange={(value) => setQuantity(product.id, value)} label={product.name} />
          <p className="font-rotulo text-2xl font-extrabold">{formatCurrency(subtotal)}</p>
        </div>
      </div>
    </motion.li>
  );
}
