"use client";

import { animate, AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ShoppingCart } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useCart } from "@/hooks/useCart";
import type { Product } from "@/types/product";
import { Button } from "@/components/ui/Button";

/** La foto del producto "vuela" hasta el ícono del carrito. */
function flyToCart(button: HTMLElement) {
  const image = button.closest("[data-product]")?.querySelector("img");
  const target = document.querySelector("[data-cart-target]");
  if (!image || !target) return;

  const from = image.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const size = Math.min(from.width, 180);
  const ghost = document.createElement("div");
  ghost.setAttribute("aria-hidden", "true");
  ghost.style.cssText = `position:fixed;z-index:60;pointer-events:none;border-radius:14px;width:${size}px;height:${size}px;left:${
    from.left + (from.width - size) / 2
  }px;top:${from.top + (from.height - size) / 2}px;background:center/cover url("${image.currentSrc}")`;
  document.body.append(ghost);

  const start = ghost.getBoundingClientRect();
  animate(
    ghost,
    {
      x: to.left + to.width / 2 - (start.left + size / 2),
      y: to.top + to.height / 2 - (start.top + size / 2),
      scale: 0.1,
      opacity: [1, 1, 0.3],
    },
    { duration: 0.65, ease: [0.5, 0, 0.3, 1] },
  ).then(() => ghost.remove());
}

interface AddToCartButtonProps {
  product: Product;
  quantity?: number;
  size?: "sm" | "lg";
  className?: string;
}

export function AddToCartButton({ product, quantity = 1, size = "sm", className }: AddToCartButtonProps) {
  const { addItem } = useCart();
  const reducedMotion = useReducedMotion();
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    addItem(product, quantity);
    if (!reducedMotion) flyToCart(event.currentTarget);
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1500);
  }

  if (!product.available) {
    return (
      <Button size={size} className={className} disabled>
        Agotado
      </Button>
    );
  }

  return (
    <Button
      size={size}
      onClick={handleClick}
      aria-label={`Agregar al carrito: ${product.name}`}
      className={`overflow-hidden ${added ? "bg-sun! text-navy!" : ""} ${className ?? ""}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={added ? "added" : "idle"}
          className="flex items-center gap-2"
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -14, opacity: 0 }}
          transition={{ duration: 0.14 }}
        >
          {added ? (
            <>
              <Check aria-hidden="true" className="size-5" /> Agregado
            </>
          ) : (
            <>
              <ShoppingCart aria-hidden="true" className="size-5 shrink-0 max-[359px]:hidden" />
              <span>
                Agregar<span className={size === "sm" ? "hidden sm:inline" : ""}> al carrito</span>
              </span>
            </>
          )}
        </motion.span>
      </AnimatePresence>
      <span role="status" className="sr-only">
        {added ? `${product.name} agregado al carrito` : ""}
      </span>
    </Button>
  );
}
