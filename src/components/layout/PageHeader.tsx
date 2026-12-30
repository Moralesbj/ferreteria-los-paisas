import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SafeImage } from "@/components/ui/SafeImage";

interface PageHeaderProps {
  title: string;
  description?: string;
  image?: string;
  parent?: { label: string; href: string };
}

export function PageHeader({ title, description, image, parent }: PageHeaderProps) {
  return (
    <div className="pegboard relative isolate overflow-hidden text-white">
      {image && (
        <div className="absolute inset-y-0 right-0 -z-10 w-full lg:w-3/5">
          <SafeImage src={image} alt="" sizes="(min-width: 1024px) 60vw, 100vw" loading="eager" />
          <div className="absolute inset-0 bg-navy/75 lg:bg-transparent lg:bg-linear-to-r lg:from-navy lg:via-navy/60 lg:to-navy/20" />
        </div>
      )}
      <div className={`container-page ${image ? "py-12 lg:py-20" : "py-9 lg:py-12"}`}>
        <nav aria-label="Ruta de navegación" className="text-sm text-white/85">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link href="/" className="inline-block py-1.5 hover:text-sun">Inicio</Link></li>
            {parent && (
              <li className="flex items-center gap-1.5">
                <ChevronRight aria-hidden="true" className="size-4" />
                <Link href={parent.href} className="inline-block py-1.5 hover:text-sun">{parent.label}</Link>
              </li>
            )}
            <li aria-current="page" className="flex items-center gap-1.5">
              <ChevronRight aria-hidden="true" className="size-4" /> {title}
            </li>
          </ol>
        </nav>
        <h1 className="font-rotulo mt-2 text-5xl leading-none font-black tracking-tight text-balance sm:text-6xl">{title}</h1>
        {description && <p className="mt-3 max-w-xl text-lg text-white/90">{description}</p>}
      </div>
    </div>
  );
}
