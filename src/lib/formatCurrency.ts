const formatter = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 });

/** 32000 → "$32.000" */
export function formatCurrency(value: number): string {
  return `$${formatter.format(value)}`;
}
