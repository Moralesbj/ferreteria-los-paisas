/** Flexómetro que se extiende de izquierda a derecha al cargar la página. */
export function TapeMeasure() {
  return (
    <div aria-hidden="true" className="relative h-10 overflow-hidden sm:h-12">
      <div className="tape-ticks tape-extend absolute inset-0 shadow-bar">
        <div className="flex h-full items-end">
          {Array.from({ length: 40 }, (_, index) => (
            <span
              key={index}
              className="font-rotulo w-20 shrink-0 pb-0.5 pl-2 text-xl leading-none font-extrabold text-navy sm:text-2xl"
            >
              {index + 1}
            </span>
          ))}
        </div>
        <span className="absolute inset-y-0 right-0 w-2.5 bg-navy" />
      </div>
    </div>
  );
}
