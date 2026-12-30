"use client";

import { createContext, useCallback, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { cartStorage, MAX_QUANTITY } from "@/lib/cartStorage";
import type { CartLine } from "@/types/cart";
import type { Product } from "@/types/product";

export interface CartContextValue {
  lines: CartLine[];
  itemCount: number;
  total: number;
  addItem: (product: Product, quantity?: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
}

export const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ products, children }: { products: Product[]; children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const stored = useSyncExternalStore(
    cartStorage.subscribe,
    cartStorage.getSnapshot,
    cartStorage.getServerSnapshot,
  );

  const lines = useMemo(() => {
    const byId = new Map(products.map((product) => [product.id, product]));
    // Un producto retirado del catálogo o agotado sale del pedido.
    return stored.flatMap(({ productId, quantity }) => {
      const product = byId.get(productId);
      return product?.available ? [{ product, quantity, subtotal: product.price * quantity }] : [];
    });
  }, [products, stored]);

  const addItem = useCallback((product: Product, quantity = 1) => {
    if (!product.available) return;
    cartStorage.update((current) =>
      current.some((line) => line.productId === product.id)
        ? current.map((line) =>
            line.productId === product.id
              ? { ...line, quantity: Math.min(line.quantity + quantity, MAX_QUANTITY) }
              : line,
          )
        : [...current, { productId: product.id, quantity }],
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    cartStorage.update((current) => current.filter((line) => line.productId !== productId));
  }, []);

  const setQuantity = useCallback(
    (productId: string, quantity: number) => {
      if (quantity < 1) return removeItem(productId);
      cartStorage.update((current) =>
        current.map((line) =>
          line.productId === productId ? { ...line, quantity: Math.min(quantity, MAX_QUANTITY) } : line,
        ),
      );
    },
    [removeItem],
  );

  const clearCart = useCallback(() => cartStorage.update(() => []), []);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      itemCount: lines.reduce((sum, line) => sum + line.quantity, 0),
      total: lines.reduce((sum, line) => sum + line.subtotal, 0),
      addItem,
      setQuantity,
      removeItem,
      clearCart,
      isOpen,
      openCart,
      closeCart,
    }),
    [lines, addItem, setQuantity, removeItem, clearCart, isOpen, openCart, closeCart],
  );

  return (
    <CartContext value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </CartContext>
  );
}
