"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, X } from "lucide-react";
import { navLinks } from "@/config/store";
import { useDialog } from "@/hooks/useDialog";
import { generalInquiryUrl } from "@/lib/whatsapp";
import type { Category } from "@/types/category";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Logo } from "./Logo";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
}

const list = { open: { transition: { staggerChildren: 0.05, delayChildren: 0.12 } }, closed: {} };
const item = { open: { opacity: 1, x: 0 }, closed: { opacity: 0, x: 24 } };

export function MobileMenu({ isOpen, onClose, categories }: MobileMenuProps) {
  const panelRef = useDialog<HTMLDivElement>(isOpen, onClose);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 xl:hidden">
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
            aria-label="Menú"
            tabIndex={-1}
            className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto overscroll-contain bg-navy text-white"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between px-4 py-3">
              <Logo onClick={onClose} />
              <button type="button" onClick={onClose} aria-label="Cerrar menú" className="grid size-11 place-items-center rounded-lg hover:bg-white/15">
                <X aria-hidden="true" className="size-7" />
              </button>
            </div>

            <motion.nav aria-label="Menú móvil" variants={list} initial="closed" animate="open" className="flex-1 px-4 pb-6">
              <ul className="border-b border-white/15 py-3">
                {navLinks.map(({ label, href }) => (
                  <motion.li key={href} variants={item}>
                    <Link href={href} onClick={onClose} className="font-rotulo flex min-h-13 items-center text-3xl font-extrabold hover:text-sun">
                      {label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <h2 className="pt-5 pb-1 text-sm text-white/70">Categorías</h2>
              <ul>
                {categories.map(({ slug, name }) => (
                  <motion.li key={slug} variants={item}>
                    <Link href={`/categoria/${slug}`} onClick={onClose} className="flex min-h-11 items-center justify-between gap-3 hover:text-sun">
                      {name}
                      <ChevronRight aria-hidden="true" className="size-4 text-sun" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.nav>

            <div className="sticky bottom-0 bg-navy p-4 shadow-[0_-12px_20px_-12px_rgb(0_0_0/0.5)]">
              <ButtonLink href={generalInquiryUrl} variant="sun" className="w-full">
                <WhatsAppIcon /> Consultar por WhatsApp
              </ButtonLink>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
