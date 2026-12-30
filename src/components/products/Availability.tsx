export function Availability({ available }: { available: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-sm ${available ? "font-medium" : "text-navy/70"}`}>
      <span
        aria-hidden="true"
        className={`size-2.5 rounded-full border-2 border-navy ${available ? "bg-sun" : "border-navy/50 bg-transparent"}`}
      />
      {available ? "Disponible" : "Agotado"}
    </span>
  );
}
