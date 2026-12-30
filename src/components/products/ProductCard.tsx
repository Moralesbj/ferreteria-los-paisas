import Link from "next/link";
import { store } from "@/config/store";
import { formatCurrency } from "@/lib/formatCurrency";
import { productInquiryUrl } from "@/lib/whatsapp";
import type { Product } from "@/types/product";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { Badge } from "@/components/ui/Badge";
import { SafeImage } from "@/components/ui/SafeImage";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Availability } from "./Availability";

interface ProductCardProps {
  product: Product;
  categoryName: string;
  sizes?: string;
}

export function ProductCard({
  product,
  categoryName,
  sizes = "(min-width: 1280px) 310px, (min-width: 1024px) 30vw, 50vw",
}: ProductCardProps) {
  const href = `/productos/${product.slug}`;

  return (
    <article
      data-product={product.slug}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white text-navy shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-lift"
    >
      <Link href={href} tabIndex={-1} aria-hidden="true" className="relative block aspect-square overflow-hidden bg-mist">
        <SafeImage
          src={product.image}
          alt={product.name}
          sizes={sizes}
          className={`transition-transform duration-700 ease-tape group-hover:scale-107 ${product.available ? "" : "opacity-60 grayscale"}`}
        />
        {product.tag && (
          <span className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3">
            <Badge tag={product.tag} />
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <p className="text-xs text-navy/70 sm:text-sm">{categoryName}</p>
        <h3 className="mt-1 text-base leading-tight font-bold text-pretty sm:text-lg">
          <Link href={href} className="decoration-sun decoration-3 underline-offset-4 hover:underline">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-[0.8125rem] leading-snug text-navy/75 sm:text-sm">{product.description}</p>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-3 gap-y-1 pt-3 sm:pt-4">
          <p>
            <span className="font-rotulo block text-[1.75rem] leading-none font-extrabold tracking-tight sm:text-3xl">
              {formatCurrency(product.price)}
            </span>
            {store.demoMode && <span className="text-xs text-navy/70">Precio de ejemplo</span>}
          </p>
          <Availability available={product.available} />
        </div>

        <div className="mt-3 flex gap-2 sm:mt-4">
          <AddToCartButton product={product} className="min-w-0 flex-1 px-2!" />
          <a
            href={productInquiryUrl(product)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Consultar por WhatsApp: ${product.name}`}
            title="Consultar por WhatsApp"
            className="grid size-11 shrink-0 place-items-center rounded-lg border-2 border-navy/20 transition-colors hover:border-navy hover:bg-navy hover:text-white"
          >
            <WhatsAppIcon />
          </a>
        </div>
      </div>
    </article>
  );
}
