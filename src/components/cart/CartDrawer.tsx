"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/hooks/useCart";
import { useDialog } from "@/hooks/useDialog";
import { Button } from "@/components/ui/Button";
import { CartLines } from "./CartLines";
import { CartTotal } from "./CartTotal";
import { CheckoutForm } from "./CheckoutForm";
import { EmptyCart } from "./EmptyCart";

export function CartDrawer() {
  const { isOpen, closeCart } = useCart();
  return <AnimatePresence>{isOpen && <DrawerPanel onClose={closeCart} />}</AnimatePresence>;
}

function DrawerPanel({ onClose }: { onClose: () => void }) {
  const { lines } = useCart();
  const panelRef = useDialog<HTMLDivElement>(true, onClose);
  const [step, setStep] = useState<"cart" | "checkout">("cart");
  const isEmpty = lines.length === 0;
  const checkout = step === "checkout" && !isEmpty;
  const iconButton = "grid size-11 place-items-center rounded-lg transition-colors hover:bg-white/15";

  return (
    <div className="fixed inset-0 z-50">
      <motion.div
        className="absolute inset-0 bg-navy/70"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={checkout ? "Datos del pedido" : "Carrito de compras"}
        tabIndex={-1}
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-lift"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "tween", duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center gap-2 bg-navy px-3 py-3 text-white">
          {checkout && (
            <button type="button" onClick={() => setStep("cart")} aria-label="Volver al carrito" className={iconButton}>
              <ArrowLeft aria-hidden="true" className="size-6" />
            </button>
          )}
          <h2 className="font-rotulo flex-1 pl-2 text-3xl font-extrabold">{checkout ? "Datos del pedido" : "Tu carrito"}</h2>
          <button type="button" onClick={onClose} aria-label="Cerrar carrito" className={iconButton}>
            <X aria-hidden="true" className="size-6" />
          </button>
        </div>
        <div aria-hidden="true" className="tape-ticks h-4 shrink-0" />

        <div className="flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-5">
          {isEmpty ? (
            <EmptyCart onNavigate={onClose} />
          ) : checkout ? (
            <div className="space-y-6 py-5">
              <CartTotal />
              <CheckoutForm onDone={onClose} />
            </div>
          ) : (
            <CartLines onNavigate={onClose} />
          )}
        </div>

        {!isEmpty && !checkout && (
          <div className="space-y-4 border-t border-navy/10 bg-mist px-5 pt-4 pb-5">
            <CartTotal />
            <Button variant="sun" size="lg" className="w-full hover:bg-navy! hover:text-white" onClick={() => setStep("checkout")}>
              Finalizar pedido
            </Button>
            <Link href="/carrito" onClick={onClose} className="flex min-h-11 items-center justify-center font-semibold underline underline-offset-4">
              Ver carrito completo
            </Link>
          </div>
        )}
      </motion.div>
    </div>
  );
}
