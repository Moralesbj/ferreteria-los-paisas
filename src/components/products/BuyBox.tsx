"use client";

import { useState } from "react";
import { productInquiryUrl } from "@/lib/whatsapp";
import type { Product } from "@/types/product";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { QuantityStepper } from "./QuantityStepper";

export function BuyBox({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        {product.available && <QuantityStepper value={quantity} onChange={setQuantity} label={product.name} />}
        <AddToCartButton product={product} quantity={quantity} size="lg" className="flex-1" />
      </div>
      <ButtonLink href={productInquiryUrl(product)} variant="outline" className="w-full">
        <WhatsAppIcon /> Consultar por WhatsApp
      </ButtonLink>
    </div>
  );
}
