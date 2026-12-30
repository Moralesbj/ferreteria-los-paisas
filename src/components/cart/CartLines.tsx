"use client";

import { AnimatePresence } from "framer-motion";
import { useCart } from "@/hooks/useCart";
import { CartItem } from "./CartItem";

export function CartLines({ onNavigate }: { onNavigate?: () => void }) {
  const { lines } = useCart();
  return (
    <ul>
      <AnimatePresence initial={false}>
        {lines.map((line) => (
          <CartItem key={line.product.id} line={line} onNavigate={onNavigate} />
        ))}
      </AnimatePresence>
    </ul>
  );
}
