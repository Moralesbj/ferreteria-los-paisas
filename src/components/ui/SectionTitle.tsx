import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface SectionTitleProps {
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  tone?: "dark" | "light";
}

export function SectionTitle({ title, description, action, tone = "dark" }: SectionTitleProps) {
  return (
    <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 lg:mb-10">
      <div className="max-w-2xl">
        <h2 className="font-rotulo text-4xl leading-none font-extrabold tracking-tight text-balance sm:text-5xl">
          {title}
        </h2>
        {description && (
          <p className={`mt-3 text-base text-pretty sm:text-lg ${tone === "light" ? "text-white/75" : "text-navy/75"}`}>
            {description}
          </p>
        )}
      </div>
      {action}
    </Reveal>
  );
}
