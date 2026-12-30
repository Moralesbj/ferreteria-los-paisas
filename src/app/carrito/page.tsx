import type { Metadata } from "next";
import { CartPageView } from "@/components/cart/CartPageView";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Carrito",
  description: "Revisa tu pedido y envíalo por WhatsApp.",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <>
      <PageHeader title="Tu carrito" description="Revisa las cantidades, deja tus datos y envía el pedido por WhatsApp." />
      <div className="bg-mist">
        <div className="container-page py-8 lg:py-12">
          <CartPageView />
        </div>
      </div>
    </>
  );
}
