"use client";

import { CircleAlert } from "lucide-react";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import { useCart } from "@/hooks/useCart";
import { buildOrderMessage, isWhatsAppConfigured, whatsappUrl } from "@/lib/whatsapp";
import type { CustomerDetails } from "@/types/cart";
import { Button, ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

type Errors = Partial<Record<keyof CustomerDetails, string>>;

const emptyCustomer: CustomerDetails = { name: "", phone: "", address: "", notes: "" };

function validate(customer: CustomerDetails): Errors {
  const errors: Errors = {};
  const digits = customer.phone.replace(/\D/g, "");
  if (customer.name.trim().length < 2) errors.name = "Escribe tu nombre para identificar el pedido.";
  if (digits.length < 7 || digits.length > 13) errors.phone = "Escribe un número de 7 a 13 dígitos, por ejemplo el de tu celular.";
  return errors;
}

const inputStyle =
  "mt-1.5 w-full rounded-lg border-2 border-navy/20 bg-white px-3.5 py-2.5 text-base placeholder:text-navy/60 hover:border-navy/40 aria-invalid:border-navy";

interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}

function Field({ id, label, hint, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="font-semibold">
        {label} {hint && <span className="font-normal text-navy/70">({hint})</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 rounded-md bg-sun/30 px-2.5 py-1.5 text-sm font-medium">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" /> {error}
        </p>
      )}
    </div>
  );
}

export function CheckoutForm({ onDone }: { onDone?: () => void }) {
  const { lines, total, clearCart } = useCart();
  const id = useId();
  const [customer, setCustomer] = useState(emptyCustomer);
  const [errors, setErrors] = useState<Errors>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  function field(key: keyof CustomerDetails) {
    return {
      id: `${id}-${key}`,
      name: key,
      value: customer[key],
      onChange: (event: { target: { value: string } }) => {
        setCustomer({ ...customer, [key]: event.target.value });
        if (errors[key]) setErrors({ ...errors, [key]: undefined });
      },
      "aria-invalid": errors[key] ? true : undefined,
      "aria-describedby": errors[key] ? `${id}-${key}-error` : undefined,
      className: inputStyle,
    };
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate(customer);
    setErrors(found);
    const firstInvalid = found.name ? "name" : found.phone ? "phone" : null;
    if (firstInvalid) {
      document.getElementById(`${id}-${firstInvalid}`)?.focus();
      return;
    }
    const url = whatsappUrl(buildOrderMessage(customer, lines, total));
    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
  }

  if (sentUrl) {
    return (
      <div role="status" className="space-y-4">
        <p className="font-rotulo text-3xl leading-none font-extrabold">Tu pedido está listo en WhatsApp</p>
        <p className="text-navy/80">
          Falta un paso: presiona enviar en el chat. La ferretería te confirmará disponibilidad y entrega.
        </p>
        <ButtonLink href={sentUrl} variant="sun" className="w-full">
          <WhatsAppIcon /> Abrir WhatsApp otra vez
        </ButtonLink>
        <Button
          variant="outline"
          className="w-full"
          onClick={() => {
            clearCart();
            onDone?.();
          }}
        >
          Ya lo envié, vaciar carrito
        </Button>
        <button type="button" onClick={() => setSentUrl(null)} className="min-h-11 w-full font-semibold underline underline-offset-4">
          Corregir mis datos
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <Field id={`${id}-name`} label="Nombre" error={errors.name}>
        <input type="text" autoComplete="name" required maxLength={80} {...field("name")} />
      </Field>
      <Field id={`${id}-phone`} label="Número de contacto" error={errors.phone}>
        <input type="tel" inputMode="tel" autoComplete="tel" required maxLength={20} {...field("phone")} />
      </Field>
      <Field id={`${id}-address`} label="Dirección de entrega" hint="opcional">
        <input type="text" autoComplete="street-address" maxLength={160} {...field("address")} />
      </Field>
      <Field id={`${id}-notes`} label="Observaciones" hint="opcional">
        <textarea rows={3} maxLength={400} placeholder="Medidas, colores, hora para recoger…" {...field("notes")} />
      </Field>
      {!isWhatsAppConfigured && (
        <p className="rounded-lg bg-sun/20 px-3.5 py-2.5 text-sm">
          El número de la ferretería aún no está configurado: WhatsApp te pedirá elegir a quién enviar el pedido.
        </p>
      )}
      <Button type="submit" variant="sun" size="lg" className="w-full hover:bg-navy! hover:text-white">
        <WhatsAppIcon /> Enviar pedido por WhatsApp
      </Button>
    </form>
  );
}
