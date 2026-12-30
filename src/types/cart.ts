import type { Product } from "./product";

/** Lo que se guarda en LocalStorage: el precio siempre sale del catálogo. */
export interface StoredCartLine {
  productId: string;
  quantity: number;
}

export interface CartLine {
  product: Product;
  quantity: number;
  subtotal: number;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  address: string;
  notes: string;
}
