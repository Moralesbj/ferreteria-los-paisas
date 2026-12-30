import Link from "next/link";
import { Hammer } from "lucide-react";
import { store } from "@/config/store";

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} aria-label={`${store.name}, ir al inicio`} className="group flex shrink-0 items-center gap-2.5 rounded-lg text-white">
      <span className="relative grid size-11 place-items-center overflow-hidden rounded-lg bg-sun text-navy">
        <Hammer aria-hidden="true" strokeWidth={2.4} className="size-6 origin-bottom-left transition-transform duration-300 group-hover:-rotate-20" />
      </span>
      <span className="font-rotulo leading-none">
        <span className="block text-sm font-semibold text-white/85">Ferretería</span>
        <span className="block text-2xl leading-[0.95] font-black tracking-tight">Los Paisas</span>
      </span>
    </Link>
  );
}
