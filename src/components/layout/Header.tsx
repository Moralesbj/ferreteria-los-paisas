"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, Search, ShoppingCart } from "lucide-react";
import { useCallback, useState } from "react";
import { navLinks } from "@/config/store";
import { useCart } from "@/hooks/useCart";
import { useScrolled } from "@/hooks/useScrolled";
import { generalInquiryUrl } from "@/lib/whatsapp";
import type { Category } from "@/types/category";
import type { Product } from "@/types/product";
import { ProductSearch } from "@/components/products/ProductSearch";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { AnnouncementBar } from "./AnnouncementBar";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

interface HeaderProps {
  products: Product[];
  categories: Category[];
}

export function Header({ products, categories }: HeaderProps) {
  const pathname = usePathname();
  const scrolled = useScrolled();
  const { itemCount, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-transform duration-300 ${scrolled ? "-translate-y-9" : ""}`}
      >
        <AnnouncementBar />
        <div
          className={`bg-navy transition-shadow duration-300 ${scrolled ? "shadow-bar" : ""}`}
        >
          <div className="container-page flex h-17 items-center gap-2 sm:gap-3 lg:gap-6">
            <Logo />

            <nav aria-label="Principal" className="hidden xl:block">
              <ul className="flex">
                {navLinks.map(({ label, href }) => {
                  const current = pathname === href;
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        aria-current={current ? "page" : undefined}
                        className="group relative flex h-11 items-center rounded-md px-3 font-medium text-white"
                      >
                        {label}
                        <span
                          className={`absolute inset-x-3 bottom-1 h-0.5 origin-left bg-sun transition-transform duration-300 ${
                            current ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                          }`}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mx-auto hidden w-full max-w-xl md:block xl:mr-0">
              <ProductSearch products={products} categories={categories} />
            </div>

            <div className="ml-auto flex items-center min-[360px]:gap-1 sm:gap-2 md:ml-0">
              <button
                type="button"
                onClick={() => setSearchOpen((open) => !open)}
                aria-expanded={searchOpen}
                aria-label={searchOpen ? "Cerrar buscador" : "Buscar productos"}
                className="grid size-11 place-items-center rounded-lg text-white transition-colors hover:bg-white/15 md:hidden"
              >
                <Search aria-hidden="true" className="size-6" />
              </button>

              <button
                type="button"
                data-cart-target
                onClick={openCart}
                aria-label={`Abrir carrito, ${itemCount} ${itemCount === 1 ? "artículo" : "artículos"}`}
                className="relative grid size-11 place-items-center rounded-lg text-white transition-colors hover:bg-white/15"
              >
                <ShoppingCart aria-hidden="true" className="size-6" />
                {itemCount > 0 && (
                  <motion.span
                    key={itemCount}
                    data-testid="cart-count"
                    initial={{ scale: 0.4 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 14 }}
                    className="absolute top-0 right-0 grid h-5 min-w-5 place-items-center rounded-full bg-sun px-1 text-xs font-bold text-navy"
                  >
                    {itemCount > 99 ? "99+" : itemCount}
                  </motion.span>
                )}
              </button>

              <div className="hidden lg:block">
                <ButtonLink href={generalInquiryUrl} variant="sun" size="sm">
                  <WhatsAppIcon /> WhatsApp
                </ButtonLink>
              </div>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-haspopup="dialog"
                aria-label="Abrir menú"
                className="grid size-11 place-items-center rounded-lg text-white transition-colors hover:bg-white/15 xl:hidden"
              >
                <Menu aria-hidden="true" className="size-7" />
              </button>
            </div>
          </div>

          {searchOpen && (
            <div className="container-page pb-3 md:hidden">
              <ProductSearch products={products} categories={categories} autoFocus onNavigate={closeSearch} />
            </div>
          )}
        </div>
      </header>

      {/* Reserva el alto del encabezado fijo. */}
      <div className="h-26" />

      <MobileMenu isOpen={menuOpen} onClose={closeMenu} categories={categories} />
    </>
  );
}
