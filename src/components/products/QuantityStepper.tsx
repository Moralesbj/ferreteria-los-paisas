"use client";

import { Minus, Plus } from "lucide-react";
import { MAX_QUANTITY } from "@/lib/cartStorage";

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  label: string;
  min?: number;
}

export function QuantityStepper({ value, onChange, label, min = 1 }: QuantityStepperProps) {
  const button = "grid size-11 place-items-center transition-colors hover:bg-mist disabled:opacity-35";
  return (
    <div role="group" aria-label={`Cantidad de ${label}`} className="inline-flex items-center overflow-hidden rounded-lg border-2 border-navy/20">
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Disminuir cantidad" className={button}>
        <Minus aria-hidden="true" className="size-4" />
      </button>
      <output className="min-w-9 text-center font-bold tabular-nums">{value}</output>
      <button type="button" onClick={() => onChange(value + 1)} disabled={value >= MAX_QUANTITY} aria-label="Aumentar cantidad" className={button}>
        <Plus aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}
