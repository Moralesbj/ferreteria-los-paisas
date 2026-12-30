import { ShoppingCart } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export function EmptyCart({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="grid justify-items-center px-4 py-12 text-center">
      <span className="grid size-20 place-items-center rounded-2xl bg-sun">
        <ShoppingCart aria-hidden="true" strokeWidth={1.75} className="size-10" />
      </span>
      <p className="font-rotulo mt-5 text-3xl font-extrabold">Tu carrito está vacío</p>
      <p className="mt-2 max-w-xs text-navy/75">Agrega lo que necesitas y envíanos la lista por WhatsApp.</p>
      <ButtonLink href="/productos" onClick={onNavigate} className="mt-6">Explorar productos</ButtonLink>
    </div>
  );
}
