import { store } from "@/config/store";
import type { CartLine, CustomerDetails } from "@/types/cart";
import type { Product } from "@/types/product";
import { formatCurrency } from "./formatCurrency";

/** Falso mientras siga el marcador temporal en la configuración. */
export const isWhatsAppConfigured = /^\d{10,15}$/.test(store.whatsappNumber);

/**
 * Sin número configurado usamos wa.me/?text=..., que abre WhatsApp y deja
 * elegir el chat: el flujo se puede probar sin inventar un teléfono.
 */
export function whatsappUrl(message: string): string {
  const number = isWhatsAppConfigured ? store.whatsappNumber : "";
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const generalInquiryUrl = whatsappUrl(
  `Hola, ${store.name}. Quiero hacer una consulta.`,
);

export function productInquiryUrl(product: Product): string {
  return whatsappUrl(
    `Hola, ${store.name}. Quiero consultar precio y disponibilidad de: ${product.name}.`,
  );
}

export function buildOrderMessage(
  customer: CustomerDetails,
  lines: CartLine[],
  total: number,
): string {
  return [
    `Hola, ${store.name}. Quiero realizar el siguiente pedido:`,
    `Cliente: ${customer.name.trim()}\nContacto: ${customer.phone.trim()}`,
    `Productos:\n${lines
      .map(({ product, quantity, subtotal }) => `- ${product.name} x ${quantity} = ${formatCurrency(subtotal)}`)
      .join("\n")}`,
    `Total estimado: ${formatCurrency(total)}`,
    `Dirección: ${customer.address.trim() || "No indicada"}`,
    `Observaciones: ${customer.notes.trim() || "Ninguna"}`,
    "Quedo atento a la confirmación de disponibilidad y entrega. Muchas gracias.",
  ].join("\n\n");
}
